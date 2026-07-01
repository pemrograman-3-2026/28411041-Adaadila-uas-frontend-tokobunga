'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/axios';

export interface ITransaksi {
  id: number;
  userId: number;
  bungaId: number;
  qty: number;
  total: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export default function AdminTransaksiPage() {
  const [transaksi, setTransaksi] = useState<ITransaksi[]>([]);

  const getData = async () => {
    try {
      const res = await api.get('/transaksi/get-all');
      setTransaksi(res.data);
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
        <h4>Data Transaksi</h4>
        <Link href={'/admin/transaksi/create'}>
          <button
            type="button"
            className="btn btn-primary"
          >
            Tambah Transaksi 
          </button>
        </Link>
      </div>

      <table className="table mt-4 table-hover table-striped">
        <thead>
          <tr>
            <th>Id</th>
            <th>User Id</th>
            <th>Bunga Id</th>
            <th>Qty</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {transaksi.map((item) => {
            return (
              <tr key={item.id}>
                <td>{item.id}</td> 
                <td>{item.userId}</td>
                <td>{item.bungaId}</td>
                <td>{item.qty}</td>
                <td>{item.total}</td>
                <td>{item.status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}