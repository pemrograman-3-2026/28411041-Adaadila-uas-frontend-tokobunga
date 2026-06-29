'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { api, baseURL } from '@/lib/axios';

export interface IBunga {
  id: number;
  nama: string;
  harga: number;
  gambar: string;
  stok: number;
  deskripsi: string;
  created_at: string;
  updated_at: string;
}

export default function AdminBungaPage() {
  const [bunga, setBunga] = useState<IBunga[]>([]);

  const getData = async () => {
    try {
      const res = await api.get('/bunga/get-all');
      setBunga(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between">
        <h4>Data Bunga</h4>
        <Link href={'/admin/bunga/create'}>
          <button
            type="button"
            className="btn btn-primary"
          >
            Tambah Bunga
          </button>
        </Link>
      </div>

      <table className="table mt-4 table-hover table-striped">
        <thead>
          <tr>
            <th>Id</th>
            <th>Nama</th>
            <th>Deskripsi</th>
            <th>Harga</th>
            <th>Stok</th>
            <th>Gambar</th>
          </tr>
        </thead>

        <tbody>
          {bunga.map((item) => {
            return (
              <tr key={item.id}>
                <td>{item.id}</td> 
                <td>{item.nama}</td>
                <td>{item.deskripsi}</td>
                <td>{item.harga}</td>
                <td>{item.stok}</td>
                
                <td>
                  <Image
                    src={`${baseURL}/image/${item.gambar}`}
                    width={100}
                    height={100}
                    alt=""
                    unoptimized
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}