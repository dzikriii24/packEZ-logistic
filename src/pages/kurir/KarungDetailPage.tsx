import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Search, 
  CheckCircle, 
  Clock,
  MapPin,
  Package,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useKarungStore } from '@/stores/karungStore';
import { usePaketStore } from '@/stores/paketStore';
import { formatDate, getStatusColor, getStatusText } from '@/lib/utils';
import { useToast } from '@/components/ui/use-toast';

export function KarungDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getKarungById } = useKarungStore();
  const { pakets, markAsDelivered } = usePaketStore();
  const { toast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('oldest');

  const karung = getKarungById(id || '');
  
  const karungPakets = useMemo(() => {
    if (!karung) return [];
    
    let filtered = pakets.filter(p => karung.paketIds.includes(p.id));
    
    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.namaPaket.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.namaPenerima.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.alamat.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }
    
    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.tanggalTambah).getTime() - new Date(b.tanggalTambah).getTime();
      } else {
        return new Date(b.tanggalTambah).getTime() - new Date(a.tanggalTambah).getTime();
      }
    });
    
    return filtered;
  }, [karung, pakets, searchTerm, statusFilter, sortBy]);

  const handleMarkDelivered = (paketId: string) => {
    markAsDelivered(paketId);
    toast({
      title: 'Paket Berhasil Dikirim',
      description: 'Status paket telah diubah menjadi terkirim',
    });
  };

  if (!karung) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Package className="h-12 w-12 mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Karung Tidak Ditemukan</h3>
          <p className="text-gray-500 mb-4">Karung dengan ID tersebut tidak ditemukan</p>
          <Button asChild>
            <Link to="/kurir/dashboard">Kembali ke Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  const pendingCount = karungPakets.filter(p => p.status === 'pending').length;
  const inTransitCount = karungPakets.filter(p => p.status === 'intransit').length;
  const deliveredCount = karungPakets.filter(p => p.status === 'delivered').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" asChild>
            <Link to="/kurir/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{karung.namaKarung}</h1>
            <p className="text-gray-600">Kelola paket dalam karung ini</p>
          </div>
        </div>
      </div>

      {/* Karung Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Package className="h-5 w-5" />
            <span>Informasi Karung</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Wilayah</p>
                <p className="text-sm text-gray-600">{karung.wilayah}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Package className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Total Paket</p>
                <p className="text-sm text-gray-600">{karung.jumlahPaket}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Jadwal Pengiriman</p>
                <p className="text-sm text-gray-600">{formatDate(karung.jadwalPengiriman)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Status</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(karung.statusKarung)}`}>
                  {getStatusText(karung.statusKarung)}
                </span>
              </div>
            </div>
          </div>
          {karung.catatan && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700"><strong>Catatan:</strong> {karung.catatan}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Menunggu</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Dalam Perjalanan</p>
                <p className="text-2xl font-bold text-blue-600">{inTransitCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Terkirim</p>
                <p className="text-2xl font-bold text-green-600">{deliveredCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter & Pencarian</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Cari Paket</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Nama paket, penerima, atau alamat..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="pending">Menunggu</SelectItem>
                  <SelectItem value="intransit">Dalam Perjalanan</SelectItem>
                  <SelectItem value="delivered">Terkirim</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Urutkan</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih urutan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="oldest">Terlama</SelectItem>
                  <SelectItem value="newest">Terbaru</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Paket List */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Paket ({karungPakets.length})</CardTitle>
          <CardDescription>
            Klik tombol "Selesai" untuk menandai paket sebagai terkirim
          </CardDescription>
        </CardHeader>
        <CardContent>
          {karungPakets.length > 0 ? (
            <div className="space-y-4">
              {karungPakets.map((paket) => (
                <div key={paket.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{paket.namaPaket}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                        <span><strong>Penerima:</strong> {paket.namaPenerima}</span>
                        <span><strong>Alamat:</strong> {paket.alamat}</span>
                        <span><strong>Ditambah:</strong> {formatDate(paket.tanggalTambah)}</span>
                      </div>
                      {paket.catatan && (
                        <p className="text-sm text-gray-600 mt-1"><strong>Catatan:</strong> {paket.catatan}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(paket.status)}`}>
                      {getStatusText(paket.status)}
                    </span>
                    {paket.status !== 'delivered' && (
                      <Button
                        size="sm"
                        onClick={() => handleMarkDelivered(paket.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Selesai
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Tidak ada paket yang sesuai dengan filter</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}