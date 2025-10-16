import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock,
  TrendingUp,
  MapPin
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { usePaketStore } from '@/stores/paketStore';
import { useKarungStore } from '@/stores/karungStore';
import { useUserStore } from '@/stores/userStore';

export function AdminDashboard() {
  const { pakets } = usePaketStore();
  const { karungs } = useKarungStore();
  const { regions } = useUserStore();

  const totalPakets = pakets.length;
  const deliveredPakets = pakets.filter(p => p.status === 'delivered').length;
  const inTransitPakets = pakets.filter(p => p.status === 'intransit').length;
  const pendingPakets = pakets.filter(p => p.status === 'pending').length;
  const totalKarungs = karungs.length;
  const completedKarungs = karungs.filter(k => k.statusKarung === 'completed').length;

  const deliveryRate = totalPakets > 0 ? Math.round((deliveredPakets / totalPakets) * 100) : 0;

  const stats = [
    {
      title: 'Total Paket',
      value: totalPakets,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Paket Terkirim',
      value: deliveredPakets,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Dalam Perjalanan',
      value: inTransitPakets,
      icon: Truck,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Menunggu',
      value: pendingPakets,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Total Karung',
      value: totalKarungs,
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Karung Selesai',
      value: completedKarungs,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
        <p className="text-gray-600">Ringkasan sistem manajemen logistik packEZ</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Delivery Rate */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Tingkat Pengiriman</span>
          </CardTitle>
          <CardDescription>
            Persentase paket yang berhasil dikirim
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="text-3xl font-bold text-primary">{deliveryRate}%</div>
            <div className="flex-1">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${deliveryRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Wilayah Aktif</CardTitle>
            <CardDescription>Distribusi paket berdasarkan wilayah</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {regions.map((region) => {
                const regionPakets = pakets.filter(p => 
                  p.alamat.toLowerCase().includes(region.nama.toLowerCase())
                );
                return (
                  <div key={region.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span className="text-sm font-medium">{region.nama}</span>
                    </div>
                    <span className="text-sm text-gray-600">{regionPakets.length} paket</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status Karung Terbaru</CardTitle>
            <CardDescription>Karung dengan status terbaru</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {karungs.slice(0, 5).map((karung) => (
                <div key={karung.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{karung.namaKarung}</p>
                    <p className="text-xs text-gray-500">{karung.wilayah}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    karung.statusKarung === 'completed' ? 'bg-green-100 text-green-800' :
                    karung.statusKarung === 'intransit' ? 'bg-blue-100 text-blue-800' :
                    karung.statusKarung === 'ready' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {karung.statusKarung}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}