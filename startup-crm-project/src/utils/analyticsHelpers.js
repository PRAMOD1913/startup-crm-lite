import { subDays, subMonths, startOfYear, isAfter, differenceInDays, parseISO, format } from 'date-fns';

// Common Filters
export const filterLeadsByDateRange = (leads, rangeStr) => {
  if (!leads || !Array.isArray(leads)) return [];
  if (rangeStr === 'All Time') return leads;
  
  const now = new Date();
  let cutoffDate;
  
  switch (rangeStr) {
    case 'Last 7 Days':
      cutoffDate = subDays(now, 7);
      break;
    case 'Last 30 Days':
      cutoffDate = subDays(now, 30);
      break;
    case 'Last 90 Days':
      cutoffDate = subDays(now, 90);
      break;
    case 'This Year':
      cutoffDate = startOfYear(now);
      break;
    default:
      return leads;
  }
  
  return leads.filter(lead => isAfter(parseISO(lead.createdAt), cutoffDate));
};

export const getStatusDistribution = (leads) => {
  const dist = leads.reduce((acc, lead) => {
    acc[lead.status] = (acc[lead.status] || 0) + 1;
    return acc;
  }, {});
  return Object.keys(dist).map(name => ({ name, value: dist[name] })).sort((a, b) => b.value - a.value);
};

export const getMonthlyLeads = (leads) => {
  const months = Array.from({ length: 6 }).map((_, i) => {
    const d = subMonths(new Date(), 5 - i);
    return format(d, 'MMM');
  });
  
  const data = months.reduce((acc, m) => {
    acc[m] = 0;
    return acc;
  }, {});
  
  leads.forEach(lead => {
    const m = format(parseISO(lead.createdAt), 'MMM');
    if (data[m] !== undefined) {
      data[m] += 1;
    }
  });
  
  return Object.keys(data).map(month => ({ month, count: data[month] }));
};

export const getConversionByMonth = (leads) => {
  const months = Array.from({ length: 6 }).map((_, i) => format(subMonths(new Date(), 5 - i), 'MMM'));
  
  const stats = months.reduce((acc, m) => {
    acc[m] = { total: 0, won: 0 };
    return acc;
  }, {});
  
  leads.forEach(lead => {
    const m = format(parseISO(lead.createdAt), 'MMM');
    if (stats[m]) {
      stats[m].total += 1;
      if (lead.status === 'Won') {
        stats[m].won += 1;
      }
    }
  });
  
  return months.map(month => ({
    month,
    rate: stats[month].total === 0 ? 0 : Math.round((stats[month].won / stats[month].total) * 100)
  }));
};

export const getRevenueByMonth = (leads) => {
  const months = Array.from({ length: 6 }).map((_, i) => format(subMonths(new Date(), 5 - i), 'MMM'));
  const data = months.reduce((acc, m) => { acc[m] = 0; return acc; }, {});
  
  leads.forEach(lead => {
    if (lead.status === 'Won' && lead.wonAt) {
      const m = format(parseISO(lead.wonAt), 'MMM');
      if (data[m] !== undefined) {
        data[m] += lead.value || 0;
      }
    }
  });
  
  return months.map(month => ({ month, revenue: data[month] }));
};

export const getPipelineValue = (leads) => {
  return leads.reduce((sum, lead) => {
    if (lead.status !== 'Won' && lead.status !== 'Lost') {
      return sum + (lead.value || 0);
    }
    return sum;
  }, 0);
};

export const getWonRevenue = (leads) => {
  return leads.filter(l => l.status === 'Won').reduce((sum, l) => sum + (l.value || 0), 0);
};

export const getAverageSalesCycle = (leads) => {
  const wonLeads = leads.filter(l => l.status === 'Won' && l.wonAt && l.createdAt);
  if (wonLeads.length === 0) return 0;
  
  const totalDays = wonLeads.reduce((sum, l) => {
    return sum + differenceInDays(parseISO(l.wonAt), parseISO(l.createdAt));
  }, 0);
  
  return Math.round(totalDays / wonLeads.length);
};

export const getLostRate = (leads) => {
  if (leads.length === 0) return 0;
  const lost = leads.filter(l => l.status === 'Lost').length;
  return Math.round((lost / leads.length) * 100);
};

export const getLeadSourceStats = (leads) => {
  const dist = leads.reduce((acc, lead) => {
    acc[lead.source] = (acc[lead.source] || 0) + 1;
    return acc;
  }, {});
  return Object.keys(dist).map(name => ({ name, count: dist[name] })).sort((a, b) => b.count - a.count);
};

export const getFunnelData = (leads) => {
  const total = leads.length;
  if (total === 0) return [];
  
  const passedContacted = leads.filter(l => ['Contacted', 'Meeting', 'Proposal', 'Won'].includes(l.status)).length;
  const passedMeeting = leads.filter(l => ['Meeting', 'Proposal', 'Won'].includes(l.status)).length;
  const passedProposal = leads.filter(l => ['Proposal', 'Won'].includes(l.status)).length;
  const won = leads.filter(l => l.status === 'Won').length;
  
  return [
    { stage: 'New', count: total },
    { stage: 'Contacted', count: passedContacted },
    { stage: 'Meeting', count: passedMeeting },
    { stage: 'Proposal', count: passedProposal },
    { stage: 'Won', count: won }
  ];
};

export const getSalesVelocity = (leads) => {
  if (leads.length === 0) return 0;
  const won = leads.filter(l => l.status === 'Won');
  const winRate = won.length / leads.length;
  const avgDealSize = won.length > 0 ? won.reduce((sum, l) => sum + (l.value || 0), 0) / won.length : 0;
  const cycle = getAverageSalesCycle(leads);
  
  if (cycle === 0) return 0;
  
  const opps = leads.length;
  return Math.round((opps * winRate * avgDealSize) / cycle);
};

export const getForecastRevenue = (leads) => {
  const revByMonth = getRevenueByMonth(leads);
  const total = revByMonth.reduce((sum, item) => sum + item.revenue, 0);
  return Math.round(total / 6);
};

export const getTopPerformers = (leads) => {
  const wonLeads = leads.filter(l => l.status === 'Won');
  const reps = wonLeads.reduce((acc, lead) => {
    const owner = lead.owner || 'Unassigned';
    acc[owner] = (acc[owner] || 0) + (lead.value || 0);
    return acc;
  }, {});
  
  return Object.keys(reps).map(name => ({ name, revenue: reps[name] })).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
};

export const getActivityHeatmapData = (leads) => {
  const data = {};
  leads.forEach(l => {
    if (l.createdAt) {
      const d = format(parseISO(l.createdAt), 'yyyy-MM-dd');
      data[d] = (data[d] || 0) + 1;
    }
    if (l.contactedAt) {
      const d = format(parseISO(l.contactedAt), 'yyyy-MM-dd');
      data[d] = (data[d] || 0) + 1;
    }
    if (l.meetingAt) {
      const d = format(parseISO(l.meetingAt), 'yyyy-MM-dd');
      data[d] = (data[d] || 0) + 1;
    }
  });
  
  return Object.keys(data).map(date => ({ date, count: data[date] }));
};
