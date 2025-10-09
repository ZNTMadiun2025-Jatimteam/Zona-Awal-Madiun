var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Zona_Awal_Madiun_Gabungan_2 = new ol.format.GeoJSON();
var features_Zona_Awal_Madiun_Gabungan_2 = format_Zona_Awal_Madiun_Gabungan_2.readFeatures(json_Zona_Awal_Madiun_Gabungan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zona_Awal_Madiun_Gabungan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zona_Awal_Madiun_Gabungan_2.addFeatures(features_Zona_Awal_Madiun_Gabungan_2);
var lyr_Zona_Awal_Madiun_Gabungan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zona_Awal_Madiun_Gabungan_2, 
                style: style_Zona_Awal_Madiun_Gabungan_2,
                popuplayertitle: 'Zona_Awal_Madiun_Gabungan',
                interactive: true,
    title: 'Zona_Awal_Madiun_Gabungan<br />\
    <img src="styles/legend/Zona_Awal_Madiun_Gabungan_2_0.png" /> Non-Pertanian<br />\
    <img src="styles/legend/Zona_Awal_Madiun_Gabungan_2_1.png" /> Pertanian<br />' });
var format_Pertanian_3 = new ol.format.GeoJSON();
var features_Pertanian_3 = format_Pertanian_3.readFeatures(json_Pertanian_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pertanian_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pertanian_3.addFeatures(features_Pertanian_3);
var lyr_Pertanian_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pertanian_3, 
                style: style_Pertanian_3,
                popuplayertitle: 'Pertanian',
                interactive: true,
    title: 'Pertanian<br />\
    <img src="styles/legend/Pertanian_3_0.png" /> Pertanian<br />' });
var format_NonPertanian_4 = new ol.format.GeoJSON();
var features_NonPertanian_4 = format_NonPertanian_4.readFeatures(json_NonPertanian_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NonPertanian_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NonPertanian_4.addFeatures(features_NonPertanian_4);
var lyr_NonPertanian_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NonPertanian_4, 
                style: style_NonPertanian_4,
                popuplayertitle: 'Non Pertanian',
                interactive: true,
    title: 'Non Pertanian<br />\
    <img src="styles/legend/NonPertanian_4_0.png" /> Non Pertanian<br />' });
var group_Madiun = new ol.layer.Group({
                                layers: [lyr_Zona_Awal_Madiun_Gabungan_2,lyr_Pertanian_3,lyr_NonPertanian_4,],
                                fold: 'open',
                                title: 'Madiun'});

lyr_GoogleMaps_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_Zona_Awal_Madiun_Gabungan_2.setVisible(true);lyr_Pertanian_3.setVisible(true);lyr_NonPertanian_4.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_GoogleSatellite_1,group_Madiun];
lyr_Zona_Awal_Madiun_Gabungan_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'JENIS_ZONA': 'JENIS_ZONA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'NOZN': 'NOZN', 'PENGGUNAAN': 'PENGGUNAAN', 'SMPBKREL': 'SMPBKREL', 'SMPBAKU': 'SMPBAKU', 'NILAIZN': 'NILAIZN', 'JMLSMPL': 'JMLSMPL', 'NILMIN': 'NILMIN', 'NILMAKS': 'NILMAKS', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'THNNILAI': 'THNNILAI', 'cluster': 'cluster', 'JNSZN': 'JNSZN', 'Luas_M2': 'Luas_M2', 'HISTZONE': 'HISTZONE', 'Kode': 'Kode', 'Surveyor': 'Surveyor', 'NIK': 'NIK', 'Nama_File': 'Nama_File', });
lyr_Pertanian_3.set('fieldAliases', {'Nomor': 'Nomor', 'No Sample': 'No Sample', 'No Identifikasi': 'No Identifikasi', 'Nama Penilai Tanah': 'Nama Penilai Tanah', 'Jenis Titik': 'Jenis Titik', 'Tanggal Pelaksanaan': 'Tanggal Pelaksanaan', 'No Surat Tugas': 'No Surat Tugas', 'Tanggal Surat Tugas': 'Tanggal Surat Tugas', 'Titik Koordinat': 'Titik Koordinat', 'Y': 'Y', 'X': 'X', 'Provinsi': 'Provinsi', 'Kota/Kabupaten': 'Kota/Kabupaten', 'Kecamatan': 'Kecamatan', 'Kelurahan/Desa': 'Kelurahan/Desa', 'Alamat': 'Alamat', 'Status Kepemilikan': 'Status Kepemilikan', 'Jenis Data': 'Jenis Data', 'Tanggal Transaksi/Penawaran': 'Tanggal Transaksi/Penawaran', 'Harga Jual Beli': 'Harga Jual Beli', 'Responden': 'Responden', 'Nama Responden': 'Nama Responden', 'Alamat Responden': 'Alamat Responden', 'No Telepon Responden': 'No Telepon Responden', 'Luas Tanah': 'Luas Tanah', 'Lebar Depan': 'Lebar Depan', 'Panjang Kebelakang': 'Panjang Kebelakang', 'Kemiringan Tanah': 'Kemiringan Tanah', 'Kesesuaian Tanah Terhadap Komoditas': 'Kesesuaian Tanah Terhadap Komoditas', 'Lebar Jalan': 'Lebar Jalan', 'Kelas Jalan': 'Kelas Jalan', 'Aksesibilitas': 'Aksesibilitas', 'Irigasi': 'Irigasi', 'Drainase': 'Drainase', 'Zoning/Peruntukan': 'Zoning/Peruntukan', 'Keterangan Zoning/Peruntukan': 'Keterangan Zoning/Peruntukan', 'Luas Bangunan': 'Luas Bangunan', 'Jenis Bangunan': 'Jenis Bangunan', 'Keterangan Jenis Bangunan': 'Keterangan Jenis Bangunan', 'Tahun Pembuatan': 'Tahun Pembuatan', 'Tahun Renovasi': 'Tahun Renovasi', 'Panjang Pagar': 'Panjang Pagar', 'Lebar Carport': 'Lebar Carport', 'Panjang Carport': 'Panjang Carport', 'Luas Carport': 'Luas Carport', 'Keadaan Fisik Umumnya': 'Keadaan Fisik Umumnya', 'Biaya Bangunan': 'Biaya Bangunan', 'Kesimpulan': 'Kesimpulan', 'Keterangan': 'Keterangan', 'Jarak Surveyor Terhadap Titik': 'Jarak Surveyor Terhadap Titik', 'TANGGAL INPUT DATA': 'TANGGAL INPUT DATA', });
lyr_NonPertanian_4.set('fieldAliases', {'Nomor': 'Nomor', 'No Sample': 'No Sample', 'No Identifikasi': 'No Identifikasi', 'Nama Penilai Tanah': 'Nama Penilai Tanah', 'Jenis Titik': 'Jenis Titik', 'Tanggal Pelaksanaan': 'Tanggal Pelaksanaan', 'No Surat Tugas': 'No Surat Tugas', 'Tanggal Surat Tugas': 'Tanggal Surat Tugas', 'Titik Koordinat': 'Titik Koordinat', 'Y': 'Y', 'X': 'X', 'Provinsi': 'Provinsi', 'Kota/Kabupaten': 'Kota/Kabupaten', 'Kecamatan': 'Kecamatan', 'Kelurahan/Desa': 'Kelurahan/Desa', 'Alamat': 'Alamat', 'Status Kepemilikan': 'Status Kepemilikan', 'Jenis Data': 'Jenis Data', 'Tanggal Transaksi/Penawaran': 'Tanggal Transaksi/Penawaran', 'Harga Jual Beli': 'Harga Jual Beli', 'Responden': 'Responden', 'Nama Responden': 'Nama Responden', 'Alamat Responden': 'Alamat Responden', 'No Telepon Responden': 'No Telepon Responden', 'Luas Tanah': 'Luas Tanah', 'Lebar Depan': 'Lebar Depan', 'Panjang Kebelakang': 'Panjang Kebelakang', 'Kemiringan Tanah': 'Kemiringan Tanah', 'Kesesuaian Tanah Terhadap Komoditas': 'Kesesuaian Tanah Terhadap Komoditas', 'Lebar Jalan': 'Lebar Jalan', 'Kelas Jalan': 'Kelas Jalan', 'Aksesibilitas': 'Aksesibilitas', 'Irigasi': 'Irigasi', 'Drainase': 'Drainase', 'Zoning/Peruntukan': 'Zoning/Peruntukan', 'Keterangan Zoning/Peruntukan': 'Keterangan Zoning/Peruntukan', 'Luas Bangunan': 'Luas Bangunan', 'Jenis Bangunan': 'Jenis Bangunan', 'Keterangan Jenis Bangunan': 'Keterangan Jenis Bangunan', 'Tahun Pembuatan': 'Tahun Pembuatan', 'Tahun Renovasi': 'Tahun Renovasi', 'Panjang Pagar': 'Panjang Pagar', 'Lebar Carport': 'Lebar Carport', 'Panjang Carport': 'Panjang Carport', 'Luas Carport': 'Luas Carport', 'Keadaan Fisik Umumnya': 'Keadaan Fisik Umumnya', 'Biaya Bangunan': 'Biaya Bangunan', 'Kesimpulan': 'Kesimpulan', 'Keterangan': 'Keterangan', 'Jarak Surveyor Terhadap Titik': 'Jarak Surveyor Terhadap Titik', 'TANGGAL INPUT DATA': 'TANGGAL INPUT DATA', });
lyr_Zona_Awal_Madiun_Gabungan_2.set('fieldImages', {'OBJECTID': 'Range', 'JENIS_ZONA': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'NOZN': 'Range', 'PENGGUNAAN': 'TextEdit', 'SMPBKREL': 'TextEdit', 'SMPBAKU': 'TextEdit', 'NILAIZN': 'TextEdit', 'JMLSMPL': 'TextEdit', 'NILMIN': 'Range', 'NILMAKS': 'Range', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'THNNILAI': 'Range', 'cluster': 'TextEdit', 'JNSZN': 'Range', 'Luas_M2': 'TextEdit', 'HISTZONE': 'TextEdit', 'Kode': 'TextEdit', 'Surveyor': 'TextEdit', 'NIK': 'TextEdit', 'Nama_File': 'TextEdit', });
lyr_Pertanian_3.set('fieldImages', {'Nomor': 'Range', 'No Sample': 'Range', 'No Identifikasi': 'TextEdit', 'Nama Penilai Tanah': 'TextEdit', 'Jenis Titik': 'TextEdit', 'Tanggal Pelaksanaan': 'DateTime', 'No Surat Tugas': 'TextEdit', 'Tanggal Surat Tugas': 'TextEdit', 'Titik Koordinat': 'TextEdit', 'Y': 'TextEdit', 'X': 'TextEdit', 'Provinsi': 'TextEdit', 'Kota/Kabupaten': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan/Desa': 'TextEdit', 'Alamat': 'TextEdit', 'Status Kepemilikan': 'TextEdit', 'Jenis Data': 'TextEdit', 'Tanggal Transaksi/Penawaran': 'TextEdit', 'Harga Jual Beli': 'TextEdit', 'Responden': 'TextEdit', 'Nama Responden': 'TextEdit', 'Alamat Responden': 'TextEdit', 'No Telepon Responden': 'TextEdit', 'Luas Tanah': 'TextEdit', 'Lebar Depan': 'TextEdit', 'Panjang Kebelakang': 'Range', 'Kemiringan Tanah': 'TextEdit', 'Kesesuaian Tanah Terhadap Komoditas': 'TextEdit', 'Lebar Jalan': 'TextEdit', 'Kelas Jalan': 'TextEdit', 'Aksesibilitas': 'TextEdit', 'Irigasi': 'TextEdit', 'Drainase': 'TextEdit', 'Zoning/Peruntukan': 'TextEdit', 'Keterangan Zoning/Peruntukan': 'TextEdit', 'Luas Bangunan': 'TextEdit', 'Jenis Bangunan': 'TextEdit', 'Keterangan Jenis Bangunan': 'TextEdit', 'Tahun Pembuatan': 'Range', 'Tahun Renovasi': 'Range', 'Panjang Pagar': 'Range', 'Lebar Carport': 'TextEdit', 'Panjang Carport': 'TextEdit', 'Luas Carport': 'Range', 'Keadaan Fisik Umumnya': 'TextEdit', 'Biaya Bangunan': 'TextEdit', 'Kesimpulan': 'TextEdit', 'Keterangan': 'TextEdit', 'Jarak Surveyor Terhadap Titik': 'TextEdit', 'TANGGAL INPUT DATA': 'TextEdit', });
lyr_NonPertanian_4.set('fieldImages', {'Nomor': 'Range', 'No Sample': 'Range', 'No Identifikasi': 'TextEdit', 'Nama Penilai Tanah': 'TextEdit', 'Jenis Titik': 'TextEdit', 'Tanggal Pelaksanaan': 'DateTime', 'No Surat Tugas': 'TextEdit', 'Tanggal Surat Tugas': 'TextEdit', 'Titik Koordinat': 'TextEdit', 'Y': 'TextEdit', 'X': 'TextEdit', 'Provinsi': 'TextEdit', 'Kota/Kabupaten': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan/Desa': 'TextEdit', 'Alamat': 'TextEdit', 'Status Kepemilikan': 'TextEdit', 'Jenis Data': 'TextEdit', 'Tanggal Transaksi/Penawaran': 'TextEdit', 'Harga Jual Beli': 'TextEdit', 'Responden': 'TextEdit', 'Nama Responden': 'TextEdit', 'Alamat Responden': 'TextEdit', 'No Telepon Responden': 'TextEdit', 'Luas Tanah': 'TextEdit', 'Lebar Depan': 'TextEdit', 'Panjang Kebelakang': 'Range', 'Kemiringan Tanah': 'TextEdit', 'Kesesuaian Tanah Terhadap Komoditas': 'TextEdit', 'Lebar Jalan': 'TextEdit', 'Kelas Jalan': 'TextEdit', 'Aksesibilitas': 'TextEdit', 'Irigasi': 'TextEdit', 'Drainase': 'TextEdit', 'Zoning/Peruntukan': 'TextEdit', 'Keterangan Zoning/Peruntukan': 'TextEdit', 'Luas Bangunan': 'TextEdit', 'Jenis Bangunan': 'TextEdit', 'Keterangan Jenis Bangunan': 'TextEdit', 'Tahun Pembuatan': 'Range', 'Tahun Renovasi': 'Range', 'Panjang Pagar': 'Range', 'Lebar Carport': 'TextEdit', 'Panjang Carport': 'TextEdit', 'Luas Carport': 'Range', 'Keadaan Fisik Umumnya': 'TextEdit', 'Biaya Bangunan': 'TextEdit', 'Kesimpulan': 'TextEdit', 'Keterangan': 'TextEdit', 'Jarak Surveyor Terhadap Titik': 'TextEdit', 'TANGGAL INPUT DATA': 'TextEdit', });
lyr_Zona_Awal_Madiun_Gabungan_2.set('fieldLabels', {'OBJECTID': 'no label', 'JENIS_ZONA': 'inline label - always visible', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'NOZN': 'inline label - always visible', 'PENGGUNAAN': 'hidden field', 'SMPBKREL': 'hidden field', 'SMPBAKU': 'hidden field', 'NILAIZN': 'hidden field', 'JMLSMPL': 'inline label - always visible', 'NILMIN': 'hidden field', 'NILMAKS': 'hidden field', 'WADMKK': 'hidden field', 'WADMPR': 'hidden field', 'THNNILAI': 'hidden field', 'cluster': 'hidden field', 'JNSZN': 'hidden field', 'Luas_M2': 'inline label - always visible', 'HISTZONE': 'hidden field', 'Kode': 'hidden field', 'Surveyor': 'inline label - always visible', 'NIK': 'hidden field', 'Nama_File': 'hidden field', });
lyr_Pertanian_3.set('fieldLabels', {'Nomor': 'inline label - always visible', 'No Sample': 'inline label - always visible', 'No Identifikasi': 'inline label - always visible', 'Nama Penilai Tanah': 'inline label - always visible', 'Jenis Titik': 'inline label - always visible', 'Tanggal Pelaksanaan': 'inline label - always visible', 'No Surat Tugas': 'inline label - always visible', 'Tanggal Surat Tugas': 'inline label - always visible', 'Titik Koordinat': 'inline label - always visible', 'Y': 'inline label - always visible', 'X': 'inline label - always visible', 'Provinsi': 'inline label - always visible', 'Kota/Kabupaten': 'inline label - always visible', 'Kecamatan': 'inline label - always visible', 'Kelurahan/Desa': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'Status Kepemilikan': 'inline label - always visible', 'Jenis Data': 'inline label - always visible', 'Tanggal Transaksi/Penawaran': 'inline label - always visible', 'Harga Jual Beli': 'inline label - always visible', 'Responden': 'inline label - always visible', 'Nama Responden': 'inline label - always visible', 'Alamat Responden': 'inline label - always visible', 'No Telepon Responden': 'inline label - always visible', 'Luas Tanah': 'inline label - always visible', 'Lebar Depan': 'inline label - always visible', 'Panjang Kebelakang': 'inline label - always visible', 'Kemiringan Tanah': 'inline label - always visible', 'Kesesuaian Tanah Terhadap Komoditas': 'inline label - always visible', 'Lebar Jalan': 'inline label - always visible', 'Kelas Jalan': 'inline label - always visible', 'Aksesibilitas': 'inline label - always visible', 'Irigasi': 'inline label - always visible', 'Drainase': 'inline label - always visible', 'Zoning/Peruntukan': 'inline label - always visible', 'Keterangan Zoning/Peruntukan': 'inline label - always visible', 'Luas Bangunan': 'inline label - always visible', 'Jenis Bangunan': 'inline label - always visible', 'Keterangan Jenis Bangunan': 'inline label - always visible', 'Tahun Pembuatan': 'inline label - always visible', 'Tahun Renovasi': 'inline label - always visible', 'Panjang Pagar': 'inline label - always visible', 'Lebar Carport': 'inline label - always visible', 'Panjang Carport': 'inline label - always visible', 'Luas Carport': 'inline label - always visible', 'Keadaan Fisik Umumnya': 'inline label - always visible', 'Biaya Bangunan': 'inline label - always visible', 'Kesimpulan': 'inline label - always visible', 'Keterangan': 'inline label - always visible', 'Jarak Surveyor Terhadap Titik': 'inline label - always visible', 'TANGGAL INPUT DATA': 'inline label - always visible', });
lyr_NonPertanian_4.set('fieldLabels', {'Nomor': 'inline label - always visible', 'No Sample': 'inline label - always visible', 'No Identifikasi': 'inline label - always visible', 'Nama Penilai Tanah': 'inline label - always visible', 'Jenis Titik': 'inline label - always visible', 'Tanggal Pelaksanaan': 'inline label - always visible', 'No Surat Tugas': 'inline label - always visible', 'Tanggal Surat Tugas': 'inline label - always visible', 'Titik Koordinat': 'inline label - always visible', 'Y': 'inline label - always visible', 'X': 'inline label - always visible', 'Provinsi': 'inline label - always visible', 'Kota/Kabupaten': 'inline label - always visible', 'Kecamatan': 'inline label - always visible', 'Kelurahan/Desa': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'Status Kepemilikan': 'inline label - always visible', 'Jenis Data': 'inline label - always visible', 'Tanggal Transaksi/Penawaran': 'inline label - always visible', 'Harga Jual Beli': 'inline label - always visible', 'Responden': 'inline label - always visible', 'Nama Responden': 'inline label - always visible', 'Alamat Responden': 'inline label - always visible', 'No Telepon Responden': 'inline label - always visible', 'Luas Tanah': 'inline label - always visible', 'Lebar Depan': 'inline label - always visible', 'Panjang Kebelakang': 'inline label - always visible', 'Kemiringan Tanah': 'inline label - always visible', 'Kesesuaian Tanah Terhadap Komoditas': 'inline label - always visible', 'Lebar Jalan': 'inline label - always visible', 'Kelas Jalan': 'inline label - always visible', 'Aksesibilitas': 'inline label - always visible', 'Irigasi': 'inline label - always visible', 'Drainase': 'inline label - always visible', 'Zoning/Peruntukan': 'inline label - always visible', 'Keterangan Zoning/Peruntukan': 'inline label - always visible', 'Luas Bangunan': 'inline label - always visible', 'Jenis Bangunan': 'inline label - always visible', 'Keterangan Jenis Bangunan': 'inline label - always visible', 'Tahun Pembuatan': 'inline label - always visible', 'Tahun Renovasi': 'inline label - always visible', 'Panjang Pagar': 'inline label - always visible', 'Lebar Carport': 'inline label - always visible', 'Panjang Carport': 'inline label - always visible', 'Luas Carport': 'inline label - always visible', 'Keadaan Fisik Umumnya': 'inline label - always visible', 'Biaya Bangunan': 'inline label - always visible', 'Kesimpulan': 'inline label - always visible', 'Keterangan': 'inline label - always visible', 'Jarak Surveyor Terhadap Titik': 'inline label - always visible', 'TANGGAL INPUT DATA': 'inline label - always visible', });
lyr_NonPertanian_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});