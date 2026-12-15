"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import type { Skatepark } from "./skatepark-types";
import { StreetSpot } from "./types";

export const useFetchLatestStreet = () =>
  useQuery<StreetSpot | null>({
    queryKey: ["latestStreet"],
    queryFn: async () => (await api.get("/street/latest")).data,
  });

export const useFetchLatestSkatepark = () =>
  useQuery<Skatepark | null>({
    queryKey: ["latestSkatepark"],
    queryFn: async () => (await api.get("/skateparks/latest")).data,
  });
