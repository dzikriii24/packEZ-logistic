import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { usePaketStore } from '@/stores/paketStore';
// import { useKarungStore } from '@/stores/karungStore';
import { useToast } from '@/components/ui/use-toast';
import { Paket } from '@/types';

interface PaketFormProps {
  paketId?: string | null;
  onClose: () => void;
}

interface PaketFormData {
  namaPaket: string;
  namaPenerima: string;
  alamat: string;
  status: 'pending' | 'intransit' | 'delivered';
  catatan: string;
  barcode: string;
}

export function PaketForm({ paketId, onClose }: PaketFormProps) {
  const { pakets, addPaket, updatePaket } = usePaketStore();
  // const { karungs } = useKarungStore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const paket = paketId ? pakets.find(p => p.id === paketId) : null;
  const isEditing = !!paketId;

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<PaketFormData>({
    defaultValues: {
      namaPaket: paket?.namaPaket || '',
      namaPenerima: paket?.namaPenerima || '',
      alamat: paket?.alamat || '',
      status: paket?.status || 'pending',
      catatan: paket?.catatan || '',
      barcode: paket?.barcode || ''
    }
  });

  useEffect(() => {
    if (paket) {
      setValue('namaPaket', paket.namaPaket);
      setValue('namaPenerima', paket.namaPenerima);
      setValue('alamat', paket.alamat);
      setValue('status', paket.status);
      setValue('catatan', paket.catatan || '');
      setValue('barcode', paket.barcode || '');
    }
  }, [paket, setValue]);

  const onSubmit = async (data: PaketFormData) => {
    setIsSubmitting(true);
    
    try {
      const paketData: Omit<Paket, 'id'> = {
        ...data,
        tanggalTambah: paket?.tanggalTambah || new Date().toISOString(),
        foto: paket?.foto,
        scanTimestamp: paket?.scanTimestamp
      };

      if (isEditing && paketId) {
        updatePaket(paketId, paketData);
        toast({
          title: 'Paket Berhasil Diperbarui',
          description: 'Data paket telah diperbarui',
        });
      } else {
        addPaket(paketData);
        toast({
          title: 'Paket Berhasil Ditambahkan',
          description: 'Paket baru telah ditambahkan',
        });
      }
      
      onClose();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Terjadi kesalahan saat menyimpan paket',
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
              <span>{isEditing ? 'Edit Paket' : 'Tambah Paket Baru'}</span>
            </CardTitle>
            <CardDescription>
              {isEditing ? 'Perbarui informasi paket' : 'Buat paket pengiriman baru'}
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
                <Label htmlFor="namaPaket">Nama Paket *</Label>
                <Input
                  id="namaPaket"
                  placeholder="Contoh: Laptop Gaming"
                  {...register('namaPaket', { required: 'Nama paket harus diisi' })}
                />
                {errors.namaPaket && (
                  <p className="text-sm text-red-600">{errors.namaPaket.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="barcode">Barcode</Label>
                <Input
                  id="barcode"
                  placeholder="Contoh: PKT001"
                  {...register('barcode')}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="namaPenerima">Nama Penerima *</Label>
                <Input
                  id="namaPenerima"
                  placeholder="Nama lengkap penerima"
                  {...register('namaPenerima', { required: 'Nama penerima harus diisi' })}
                />
                {errors.namaPenerima && (
                  <p className="text-sm text-red-600">{errors.namaPenerima.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select 
                  value={watch('status')} 
                  onValueChange={(value) => setValue('status', value as any)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Menunggu</SelectItem>
                    <SelectItem value="intransit">Dalam Perjalanan</SelectItem>
                    <SelectItem value="delivered">Terkirim</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="alamat">Alamat Lengkap *</Label>
              <Input
                id="alamat"
                placeholder="Alamat lengkap penerima"
                {...register('alamat', { required: 'Alamat harus diisi' })}
              />
              {errors.alamat && (
                <p className="text-sm text-red-600">{errors.alamat.message}</p>
              )}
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