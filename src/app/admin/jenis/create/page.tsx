'use client'

import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function CreateJenisPage () {

    const [namaJenis, setNamaJenis] = useState('')
    const router = useRouter()

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        try {
           const res = await api.post('jenis/create', {
                nama_jenis: namaJenis
           }) 
           showToast(res.data.message, 'success')
           setNamaJenis('')
           router.push('/admin/jenis')
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <h4>Input Jenis</h4>
            <form onSubmit={onSubmit}>
                <div className="mb-3">
                    <label className="form-label small fw-semibold">Nama Jenis</label>
                    <input 
                        type="text"
                        name="nama_jenis"
                        className="form-control form-control-sm py-2"
                        value={namaJenis}
                        onChange={(e) => setNamaJenis(e.target.value)}
                     />
                </div>
                <button type="submit" className="btn btn-primary">Save</button>
            </form>
        </div>
    )
}