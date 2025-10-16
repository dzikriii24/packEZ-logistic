import { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Package, 
  Search,
  MapPin,
  User,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { usePaketStore } from '@/stores/paketStore';
import { useKarungStore } from '@/stores/karungStore';
import { formatDate, getStatusColor, getStatusText } from '@/lib/utils';
import { PaketForm } from '@/components/forms/PaketForm';

export function PaketManagement() {
  const { pakets, deletePaket } = usePaketStore();
  const { karungs } = useKarungStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingPaket, setEditingPaket] = useState<string | null>(null);

  const filteredPakets = pakets.filter(paket => {
    const matchesSearch = paket.namaPaket.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         paket.namaPenerima.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         paket.alamat.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || paket.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleEdit = (paketId: string) => {
    setEditingPaket(paketId);
    setShowForm(true);
  };

  const handleDelete = (paketId: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus paket ini?')) {
      deletePaket(paketId);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingPaket(null);
  };

  const getKarungForPaket = (paketId: string) => {
    return karungs.find(k => k.paketIds.includes(paketId));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Paket</h1>
          <p className="text-gray-600">Kelola paket pengiriman</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Tambah Paket
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter & Pencarian</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          </div>
        </CardContent>
      </Card>

      {/* Paket List */}
      <div className="space-y-4">
        {filteredPakets.map((paket) => {
          const karung = getKarungForPaket(paket.id);
          return (
            <Card key={paket.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-medium text-gray-900">{paket.namaPaket}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(paket.status)}`}>
                          {getStatusText(paket.status)}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <User className="h-4 w-4" />
                            <span><strong>Penerima:</strong> {paket.namaPenerima}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span><strong>Alamat:</strong> {paket.alamat}</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4" />
                            <span><strong>Ditambah:</strong> {formatDate(paket.tanggalTambah)}</span>
                          </div>
                          {karung && (
                            <div className="flex items-center space-x-2">
                              <Package className="h-4 w-4" />
                              <span><strong>Karung:</strong> {karung.namaKarung}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      {paket.catatan && (
                        <div className="mt-2 p-2 bg-gray-50 rounded text-sm">
                          <strong>Catatan:</strong> {paket.catatan}
                        </div>
                      )}
                      {paket.scanTimestamp && (
                        <div className="mt-2 text-sm text-green-600">
                          <strong>Dikirim:</strong> {formatDate(paket.scanTimestamp)}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(paket.id)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(paket.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredPakets.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <Package className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Tidak ada paket</h3>
            <p className="text-gray-500 mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada paket yang sesuai dengan filter' 
                : 'Belum ada paket yang dibuat'
              }
            </p>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Tambah Paket Pertama
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Form Modal */}
      {showForm && (
        <PaketForm
          paketId={editingPaket}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}