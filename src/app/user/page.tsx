'use client';
import { useEffect, useState } from 'react';
import { api, baseURL } from '@/lib/axios';
import { IBunga } from '../admin/bunga/page';
import Image from 'next/image';

export default function UserDashboardPage() {
  const [bunga, setBunga] = useState<any[]>([]);

  const getData = async () => {
    try {
      const response = await api.get('bunga/get-all');
      setBunga(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <div className="row">
        {bunga.map((bunga) => (
          <div
            key={bunga.id}
            className="col-md-4 col-sm-6 col-xs-12"
          >
            <div className="card">
              <Image
                unoptimized
                alt=""
                src={`${baseURL}/image/${bunga.gambar}`}
                width={416}
                height={200}
              />
              <div className="card-body">
                <h5 className="card-title">{bunga.title}</h5>
                <p className="card-text">{bunga.jenis?.nama_jenis}</p>
                <div className="d-flex gap-1">
                  <button className="btn btn-primary">Detail</button>
                  <button className="btn btn-warning">Beli</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
