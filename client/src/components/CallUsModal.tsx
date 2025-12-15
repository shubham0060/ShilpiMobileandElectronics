import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, MapPin } from "lucide-react";

const STORE_LOCATIONS = [
  { id: "khanpur", name: "Khanpur", phone: "9818712223", address: "38/4 Pilli Khothi, PNB Bank Road, Khanpur, New Delhi 110062" },
  { id: "devli", name: "Devli", phone: "8700118194", address: "A-18, Khanpur Extension, Devli Road, New Delhi 110062" },
  { id: "molarband", name: "Molarband (Badarpur)", phone: "9625094644", address: "B 66, Main Road, Molarband Village, Badarpur 110044" },
  { id: "khanpur-2", name: "Khanpur (Pilli Kothi)", phone: "8800220591", address: "40/11 Pilli Kothi, PNB Bank Road, Khanpur, New Delhi 110062" },
  { id: "sangam-vihar", name: "Sangam Vihar", phone: "8130392969", address: "L 2nd, Shani Bazar Road, Sangam Vihar, New Delhi 110080" },
  { id: "sangam-vihar-2", name: "Sangam Vihar (Ratiya Marg)", phone: "8448368866", address: "E-67 Ratiya Marg, Main Road, Sangam Vihar, New Delhi 110062" },
  { id: "pulphladpur", name: "Pulphladpur", phone: "7982332204", address: "A-5, Main Surajkund Road, Pulphladpur 110044" },
  { id: "pul-pehladpur", name: "Pul Pehladpur", phone: "8287022279", address: "Shop No 2, Property No 33A, Pul Pehladpur, New Delhi 110044" },
  { id: "jaitpur", name: "Jaitpur (Love Kush Chowk)", phone: "9818712226", address: "I-57/5 GF Hari Nagar, Extension Badarpur, Lovekush Chowk, New Delhi 110044" },
  { id: "madanpur-khadar", name: "Madanpur Khadar", phone: "9818712227", address: "H No 1-A, G/F, Madanpur Khadar Extension, New Delhi 110076" },
];

interface CallUsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CallUsModal({ isOpen, onClose }: CallUsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-callus">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl flex items-center gap-2">
            <Phone className="h-6 w-6 text-primary" />
            Call Our Stores
          </DialogTitle>
        </DialogHeader>

        <div className="mt-6 space-y-3">
          {STORE_LOCATIONS.map((store) => (
            <Card key={store.id} className="p-4 hover-elevate transition-all cursor-pointer" data-testid={`card-store-${store.id}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <h3 className="font-semibold text-lg text-foreground" data-testid={`text-store-name-${store.id}`}>
                    {store.name}
                  </h3>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                    <span data-testid={`text-store-address-${store.id}`}>{store.address}</span>
                  </div>
                </div>
                <a href={`tel:+91${store.phone}`} className="flex-shrink-0">
                  <Button 
                    size="lg" 
                    className="gap-2 whitespace-nowrap" 
                    data-testid={`button-call-${store.id}`}
                  >
                    <Phone className="h-4 w-4" />
                    <span>{store.phone}</span>
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
          <p className="text-sm text-muted-foreground text-center">
            <span className="font-semibold text-foreground">Store Hours:</span> 10:30 AM - 9:30 PM Daily
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
