"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AidePage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-black">Centre d’aide</h1>

      <Card>
        <CardContent className="pt-4">
          <Accordion type="multiple" className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Comment remplir le carnet de suivi ?</AccordionTrigger>
              <AccordionContent>
                Cliquez sur le repas souhaité (ex. Déjeuner), puis sélectionnez "Avant" ou "Après". Vous pourrez alors saisir vos données comme la glycémie ou la tension.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Que faire si j’ai oublié de saisir une donnée ?</AccordionTrigger>
              <AccordionContent>
                Vous pouvez retourner dans le carnet de suivi et ajouter manuellement l'information pour la journée concernée.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Quels types de documents puis-je ajouter ?</AccordionTrigger>
              <AccordionContent>
                Vous pouvez ajouter des fichiers PDF, des images (JPG, PNG), des ordonnances, résultats d’analyse, etc.
              </AccordionContent>
            </AccordionItem>
            {/* Ajoute autant de questions que tu veux ici */}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  )
}
