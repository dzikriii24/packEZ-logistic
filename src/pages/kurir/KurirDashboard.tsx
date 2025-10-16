import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock,
  MapPin,
  Calendar
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useKarungStore } from '@/stores/karungStore';
import { usePaketStore } from '@/stores/paketStore';
import { useAuthStore } from '@/stores/authStore';
import { formatDate } from '@/lib/utils';
import { Link } from 'react-router-dom';

export function KurirDashboard() {
  const { user } = useAuthStore();
  const { getKarungsByKurir } = useKarungStore();
  const { pakets } = usePaketStore();

  const myKarungs = getKarungsByKurir(user?.id || '');
  const todayKarungs = myKarungs.filter(k => 
    new Date(k.jadwalPengiriman).toDateString() === new Date().toDateString()
  );
  const inTransitKarungs = myKarungs.filter(k => k.statusKarung === 'intransit');
  const completedKarungs = myKarungs.filter(k => k.statusKarung === 'completed');

  // Get pakets from my karungs
  const myPakets = pakets.filter(p => 
    myKarungs.some(k => k.paketIds.includes(p.id))
  );
  const deliveredToday = myPakets.filter(p => 
    p.status === 'delivered' && 
    p.scanTimestamp && 
    new Date(p.scanTimestamp).toDateString() === new Date().toDateString()
  ).length;

  const stats = [
    {
      title: 'Karung Hari Ini',
      value: todayKarungs.length,
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Dalam Perjalanan',
      value: inTransitKarungs.length,
      icon: Truck,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Selesai',
      value: completedKarungs.length,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Paket Terkirim Hari Ini',
      value: deliveredToday,
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Kurir</h1>
        <p className="text-gray-600">Selamat datang, {user?.name}! Kelola pengiriman Anda hari ini.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* Today's Karungs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Karung Hari Ini</span>
          </CardTitle>
          <CardDescription>
            Karung yang dijadwalkan untuk dikirim hari ini
          </CardDescription>
        </CardHeader>
        <CardContent>
          {todayKarungs.length > 0 ? (
            <div className="space-y-4">
              {todayKarungs.map((karung) => (
                <div key={karung.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{karung.namaKarung}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{karung.wilayah}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Package className="h-4 w-4" />
                          <span>{karung.jumlahPaket} paket</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{formatDate(karung.jadwalPengiriman)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      karung.statusKarung === 'ready' ? 'bg-orange-100 text-orange-800' :
                      karung.statusKarung === 'intransit' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {karung.statusKarung}
                    </span>
                    <Button asChild size="sm">
                      <Link to={`/kurir/karung/${karung.id}`}>
                        Lihat Detail
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Tidak ada karung yang dijadwalkan hari ini</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Karung Saya</CardTitle>
            <CardDescription>Semua karung yang ditugaskan kepada Anda</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myKarungs.slice(0, 5).map((karung) => (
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

        <Card>
          <CardHeader>
            <CardTitle>Paket Terbaru</CardTitle>
            <CardDescription>Paket terbaru dalam karung Anda</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myPakets.slice(0, 5).map((paket) => (
                <div key={paket.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{paket.namaPaket}</p>
                    <p className="text-xs text-gray-500">{paket.namaPenerima}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    paket.status === 'delivered' ? 'bg-green-100 text-green-800' :
                    paket.status === 'intransit' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {paket.status}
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