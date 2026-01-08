// src/pages/Contacto.tsx
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";

export default function Contacto() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Contacto</h1>

      <Card>
        <CardHeader>
          <CardTitle>Cómo contactarnos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-slate-300">
          <p>Email: reservas@hotel.example</p>
          <p>Teléfono: 900 000 000</p>
          <p>Horario: 9:00 — 20:00</p>
        </CardContent>
      </Card>

      {/* Ubicación con Google Maps */}
      <Card>
        <CardHeader>
          <CardTitle>Nuestra ubicación</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.5247789384747!2d-15.446590869894711!3d28.127483254210276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc40b5203ec8e2f3%3A0x1234567890abcdef!2sHotel%20Management!5e0!3m2!1ses!2ses!4v1234567890123"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full rounded-lg"
            />
          </div>
          <div className="text-center">
            <p className="text-slate-300">
              📍 <span className="font-medium text-slate-100">28.1275° N, 15.4466° W</span>
            </p>
            <p className="text-sm text-slate-400 mt-2">
              Contáctanos: <a href="mailto:info@hotel.com" className="text-blue-400 hover:text-blue-300">info@hotel.com</a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
