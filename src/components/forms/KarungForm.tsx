import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useKarungStore } from '@/stores/karungStore';
import { useUserStore } from '@/stores/userStore';
import { useToast } from '@/components/ui/use-toast';
// import { Karung } from '@/types';

interface KarungFormProps {
  karungId?: string | null;
  onClose: () => void;
}

interface KarungFormData {
  namaKarung: string;
  wilayah: string;
  kurirTerpilih: string;
  jadwalPengiriman: string;
  statusKarung: 'draft' | 'ready' | 'intransit' | 'completed';
  catatan: string;
}

export function KarungForm({ karungId, onClose }: KarungFormProps) {
  const { karungs, addKarung, updateKarung } = useKarungStore();
  const { users, regions } = useUserStore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const karung = karungId ? karungs.find(k => k.id === karungId) : null;
  const isEditing = !!karungId;

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<KarungFormData>({
    defaultValues: {
      namaKarung: karung?.namaKarung || '',
      wilayah: karung?.wilayah || '',
      kurirTerpilih: karung?.kurirTerpilih || '',
      jadwalPengiriman: karung?.jadwalPengiriman ? 
        new Date(karung.jadwalPengiriman).toISOString().slice(0, 16) : '',
      statusKarung: karung?.statusKarung || 'draft',
      catatan: karung?.catatan || ''
    }
  });

  const selectedKurir = watch('kurirTerpilih');
  const selectedWilayah = watch('wilayah');

  useEffect(() => {
    if (karung) {
      setValue('namaKarung', karung.namaKarung);
      setValue('wilayah', karung.wilayah);
      setValue('kurirTerpilih', karung.kurirTerpilih);
      setValue('jadwalPengiriman', new Date(karung.jadwalPengiriman).toISOString().slice(0, 16));
      setValue('statusKarung', karung.statusKarung);
      setValue('catatan', karung.catatan || '');
    }
  }, [karung, setValue]);

  const onSubmit = async (data: KarungFormData) => {
    setIsSubmitting(true);
    
    try {
      const karungData = {
        ...data,
        jadwalPengiriman: new Date(data.jadwalPengiriman).toISOString(),
        jumlahPaket: karung?.jumlahPaket || 0,
        paketIds: karung?.paketIds || [],
        fotoKarung: karung?.fotoKarung
      };

      if (isEditing && karungId) {
        updateKarung(karungId, karungData);
        toast({
          title: 'Karung Berhasil Diperbarui',
          description: 'Data karung telah diperbarui',
        });
      } else {
        addKarung(karungData);
        toast({
          title: 'Karung Berhasil Ditambahkan',
          description: 'Karung baru telah ditambahkan',
        });
      }
      
      onClose();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Terjadi kesalahan saat menyimpan karung',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Package className="h-5 w-5" />
              <span>{isEditing ? 'Edit Karung' : 'Tambah Karung Baru'}</span>
            </CardTitle>
            <CardDescription>
              {isEditing ? 'Perbarui informasi karung' : 'Buat karung pengiriman baru'}
            </CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="namaKarung">Nama Karung *</Label>
                <Input
                  id="namaKarung"
                  placeholder="Contoh: Karung Bandung Utara #1"
                  {...register('namaKarung', { required: 'Nama karung harus diisi' })}
                />
                {errors.namaKarung && (
                  <p className="text-sm text-red-600">{errors.namaKarung.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="wilayah">Wilayah *</Label>
                <Select value={selectedWilayah} onValueChange={(value) => setValue('wilayah', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih wilayah" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map((region) => (
                      <SelectItem key={region.id} value={region.nama}>
                        {region.nama}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.wilayah && (
                  <p className="text-sm text-red-600">{errors.wilayah.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="kurirTerpilih">Kurir Terpilih *</Label>
                <Select value={selectedKurir} onValueChange={(value) => setValue('kurirTerpilih', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih kurir" />
                  </SelectTrigger>
                  <SelectContent>
                    {users.filter(u => u.role === 'kurir').map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.kurirTerpilih && (
                  <p className="text-sm text-red-600">{errors.kurirTerpilih.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="jadwalPengiriman">Jadwal Pengiriman *</Label>
                <Input
                  id="jadwalPengiriman"
                  type="datetime-local"
                  {...register('jadwalPengiriman', { required: 'Jadwal pengiriman harus diisi' })}
                />
                {errors.jadwalPengiriman && (
                  <p className="text-sm text-red-600">{errors.jadwalPengiriman.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="statusKarung">Status Karung</Label>
              <Select 
                value={watch('statusKarung')} 
                onValueChange={(value) => setValue('statusKarung', value as any)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="ready">Siap Kirim</SelectItem>
                  <SelectItem value="intransit">Dalam Perjalanan</SelectItem>
                  <SelectItem value="completed">Selesai</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="catatan">Catatan</Label>
              <Input
                id="catatan"
                placeholder="Catatan tambahan (opsional)"
                {...register('catatan')}
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Menyimpan...' : (isEditing ? 'Perbarui' : 'Simpan')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}