import { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Package, 
  MapPin,
  Calendar,
  User,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useKarungStore } from '@/stores/karungStore';
import { useUserStore } from '@/stores/userStore';
import { formatDate, getStatusColor, getStatusText } from '@/lib/utils';
import { KarungForm } from '@/components/forms/KarungForm';

export function KarungManagement() {
  const { karungs, deleteKarung } = useKarungStore();
  const { users } = useUserStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingKarung, setEditingKarung] = useState<string | null>(null);

  const filteredKarungs = karungs.filter(karung => {
    const matchesSearch = karung.namaKarung.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         karung.wilayah.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || karung.statusKarung === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleEdit = (karungId: string) => {
    setEditingKarung(karungId);
    setShowForm(true);
  };

  const handleDelete = (karungId: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus karung ini?')) {
      deleteKarung(karungId);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingKarung(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Karung</h1>
          <p className="text-gray-600">Kelola karung pengiriman</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Tambah Karung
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
              <label className="text-sm font-medium">Cari Karung</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Nama karung atau wilayah..."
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
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="ready">Siap Kirim</SelectItem>
                  <SelectItem value="intransit">Dalam Perjalanan</SelectItem>
                  <SelectItem value="completed">Selesai</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Karung List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredKarungs.map((karung) => {
          const kurir = users.find(u => u.id === karung.kurirTerpilih);
          return (
            <Card key={karung.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{karung.namaKarung}</CardTitle>
                    <CardDescription className="flex items-center space-x-1 mt-1">
                      <MapPin className="h-4 w-4" />
                      <span>{karung.wilayah}</span>
                    </CardDescription>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(karung.statusKarung)}`}>
                    {getStatusText(karung.statusKarung)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Package className="h-4 w-4" />
                    <span>{karung.jumlahPaket} paket</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <User className="h-4 w-4" />
                    <span>{kurir?.name || 'Tidak ada kurir'}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(karung.jadwalPengiriman)}</span>
                  </div>
                  {karung.catatan && (
                    <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                      <strong>Catatan:</strong> {karung.catatan}
                    </p>
                  )}
                  <div className="flex space-x-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(karung.id)}
                      className="flex-1"
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(karung.id)}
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

      {filteredKarungs.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <Package className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Tidak ada karung</h3>
            <p className="text-gray-500 mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tidak ada karung yang sesuai dengan filter' 
                : 'Belum ada karung yang dibuat'
              }
            </p>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Tambah Karung Pertama
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Form Modal */}
      {showForm && (
        <KarungForm
          karungId={editingKarung}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}