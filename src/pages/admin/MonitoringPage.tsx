import { useState, useMemo } from 'react';
import { Calendar, BarChart3, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { usePaketStore } from '@/stores/paketStore';
import { useKarungStore } from '@/stores/karungStore';
import { useUserStore } from '@/stores/userStore';
// import { formatDate } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// const COLORS = ['#EF4444', '#FB923C', '#10B981', '#3B82F6', '#8B5CF6'];

export function MonitoringPage() {
  const { pakets } = usePaketStore();
  const { karungs } = useKarungStore();
  const { regions } = useUserStore();
  const [dateRange, setDateRange] = useState('7days');
  const [chartType, setChartType] = useState('bar');

  const chartData = useMemo(() => {
    const now = new Date();
    const days = dateRange === '7days' ? 7 : dateRange === '30days' ? 30 : 90;
    const data = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayPakets = pakets.filter(p => 
        p.tanggalTambah.startsWith(dateStr)
      );
      
      const deliveredPakets = dayPakets.filter(p => p.status === 'delivered');
      const inTransitPakets = dayPakets.filter(p => p.status === 'intransit');
      const pendingPakets = dayPakets.filter(p => p.status === 'pending');

      data.push({
        date: dateStr,
        total: dayPakets.length,
        delivered: deliveredPakets.length,
        inTransit: inTransitPakets.length,
        pending: pendingPakets.length,
        deliveryRate: dayPakets.length > 0 ? Math.round((deliveredPakets.length / dayPakets.length) * 100) : 0
      });
    }

    return data;
  }, [pakets, dateRange]);

  const regionData = useMemo(() => {
    return regions.map(region => {
      const regionPakets = pakets.filter(p => 
        p.alamat.toLowerCase().includes(region.nama.toLowerCase())
      );
      const delivered = regionPakets.filter(p => p.status === 'delivered').length;
      
      return {
        name: region.nama,
        total: regionPakets.length,
        delivered,
        deliveryRate: regionPakets.length > 0 ? Math.round((delivered / regionPakets.length) * 100) : 0
      };
    });
  }, [pakets, regions]);

  const statusData = useMemo(() => {
    const statusCounts = {
      pending: pakets.filter(p => p.status === 'pending').length,
      intransit: pakets.filter(p => p.status === 'intransit').length,
      delivered: pakets.filter(p => p.status === 'delivered').length
    };

    return Object.entries(statusCounts).map(([status, count]) => ({
      name: status === 'pending' ? 'Menunggu' : status === 'intransit' ? 'Dalam Perjalanan' : 'Terkirim',
      value: count,
      color: status === 'pending' ? '#F59E0B' : status === 'intransit' ? '#3B82F6' : '#10B981'
    }));
  }, [pakets]);

  const totalStats = useMemo(() => {
    const totalPakets = pakets.length;
    const deliveredPakets = pakets.filter(p => p.status === 'delivered').length;
    const totalKarungs = karungs.length;
    const completedKarungs = karungs.filter(k => k.statusKarung === 'completed').length;
    
    return {
      totalPakets,
      deliveredPakets,
      totalKarungs,
      completedKarungs,
      deliveryRate: totalPakets > 0 ? Math.round((deliveredPakets / totalPakets) * 100) : 0
    };
  }, [pakets, karungs]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Monitoring & Analytics</h1>
        <p className="text-gray-600">Analisis performa pengiriman dan statistik sistem</p>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Data</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Periode Waktu</label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih periode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">7 Hari Terakhir</SelectItem>
                  <SelectItem value="30days">30 Hari Terakhir</SelectItem>
                  <SelectItem value="90days">90 Hari Terakhir</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Jenis Chart</label>
              <Select value={chartType} onValueChange={setChartType}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih jenis chart" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bar">Bar Chart</SelectItem>
                  <SelectItem value="line">Line Chart</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paket</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalPakets}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paket Terkirim</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.deliveredPakets}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tingkat Pengiriman</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.deliveryRate}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Karung Selesai</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.completedKarungs}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Delivery Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Pengiriman Harian</CardTitle>
            <CardDescription>
              Jumlah paket per hari dalam {dateRange === '7days' ? '7' : dateRange === '30days' ? '30' : '90'} hari terakhir
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'bar' ? (
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="delivered" fill="#10B981" name="Terkirim" />
                    <Bar dataKey="inTransit" fill="#3B82F6" name="Dalam Perjalanan" />
                    <Bar dataKey="pending" fill="#F59E0B" name="Menunggu" />
                  </BarChart>
                ) : (
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="delivered" stroke="#10B981" name="Terkirim" />
                    <Line type="monotone" dataKey="inTransit" stroke="#3B82F6" name="Dalam Perjalanan" />
                    <Line type="monotone" dataKey="pending" stroke="#F59E0B" name="Menunggu" />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribusi Status Paket</CardTitle>
            <CardDescription>
              Persentase paket berdasarkan status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Regional Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Performa Regional</CardTitle>
          <CardDescription>
            Distribusi paket dan tingkat pengiriman per wilayah
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="total" fill="#3B82F6" name="Total Paket" />
                <Bar dataKey="delivered" fill="#10B981" name="Terkirim" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}