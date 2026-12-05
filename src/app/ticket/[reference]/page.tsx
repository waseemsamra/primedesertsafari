'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ticketBlock, type TicketData } from '@/lib/ticket';

export default function TicketPage() {
  const params = useParams<{ reference: string }>();
  const reference = (params?.reference || '').toString();
  const [booking, setBooking] = useState<TicketData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      const { data, error: err } = await supabase
        .from('bookings')
        .select('reference,tour_title,full_name,email,phone,booking_date,travelers,package_option,vehicle_option,amount,currency,status')
        .eq('reference', reference)
        .single();
      if (err) setError(err.message);
      setBooking((data as TicketData) || null);
      setLoading(false);
    })();
  }, [reference]);

  return (
    <div style={{ minHeight: '100vh', background: '#f4f7f6', padding: '40px 16px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: 0 }}>Booking Ticket</h1>
          <p style={{ color: '#64748b', fontSize: 13, margin: '4px 0 0' }}>Prime Desert Safari</p>
        </div>
        {loading ? (
          <p style={{ textAlign: 'center', color: '#64748b' }}>Loading…</p>
        ) : error || !booking ? (
          <p style={{ textAlign: 'center', color: '#dc2626' }}>Ticket not found.</p>
        ) : (
          <>
            <div dangerouslySetInnerHTML={{ __html: ticketBlock(booking) }} />
            <button
              type="button"
              onClick={() => window.print()}
              style={{ marginTop: 18, width: '100%', padding: '14px', background: '#f6a821', color: '#fff', border: 'none', borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}
            >
              Print / Save as PDF
            </button>
          </>
        )}
      </div>
    </div>
  );
}