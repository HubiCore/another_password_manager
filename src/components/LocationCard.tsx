import { Card } from "heroui-native";
import type { JSX } from "react";

import type { LocationEntry } from "@/api/location";

type LocationCardProps = {
  entry: LocationEntry;
};

export default function LocationCard({ entry }: LocationCardProps): JSX.Element {
  const { ip, latitude, longitude, city, createdAt } = entry;

  return (
    <Card>
      <Card.Body className="gap-1">
        <Card.Title>{ip}</Card.Title>
        {city ? <Card.Description>{city}</Card.Description> : null}
        <Card.Description selectable>
          {latitude.toFixed(5)}, {longitude.toFixed(5)}
        </Card.Description>
        <Card.Description>{createdAt.toLocaleString("pl-PL")}</Card.Description>
      </Card.Body>
    </Card>
  );
}
