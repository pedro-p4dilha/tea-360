import { MapPin, Star, Video } from "lucide-react";
import { Professional } from "../types";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

export function ProfessionalCard({ professional, onProfile, onContact }: { professional: Professional; onProfile: () => void; onContact: () => void }) {
  return (
    <Card className="grid gap-4">
      <div><h3 className="text-xl font-black text-ink">{professional.name}</h3><p className="font-semibold text-orange-dark">{professional.specialty}</p></div>
      <p className="text-sm leading-relaxed text-body">{professional.bio}</p>
      <div className="flex flex-wrap gap-2">{professional.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}</div>
      <div className="grid gap-2 text-sm text-body">
        <span className="flex items-center gap-2"><MapPin size={16} /> {professional.city}</span>
        <span className="flex items-center gap-2"><Video size={16} /> {professional.mode}</span>
        <span className="flex items-center gap-2"><Star size={16} /> {professional.rating} • {professional.availability}</span>
      </div>
      <div className="flex flex-wrap gap-2"><Button variant="secondary" onClick={onProfile}>Ver perfil</Button><Button onClick={onContact}>Solicitar contato</Button></div>
    </Card>
  );
}
