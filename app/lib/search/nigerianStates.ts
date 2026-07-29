import { Coordinates } from "./useGeolocation";

export interface NigerianState {
  slug: string;
  name: string;
  coords: Coordinates;
}

// Representative coordinates: each state's capital city.
export const NIGERIAN_STATES: NigerianState[] = [
  { slug: "abia", name: "Abia", coords: { latitude: 5.5257, longitude: 7.4951 } },
  { slug: "adamawa", name: "Adamawa", coords: { latitude: 9.2035, longitude: 12.4954 } },
  { slug: "akwa-ibom", name: "Akwa Ibom", coords: { latitude: 5.0377, longitude: 7.9128 } },
  { slug: "anambra", name: "Anambra", coords: { latitude: 6.212, longitude: 7.069 } },
  { slug: "bauchi", name: "Bauchi", coords: { latitude: 10.3158, longitude: 9.8442 } },
  { slug: "bayelsa", name: "Bayelsa", coords: { latitude: 4.9247, longitude: 6.2676 } },
  { slug: "benue", name: "Benue", coords: { latitude: 7.7322, longitude: 8.5391 } },
  { slug: "borno", name: "Borno", coords: { latitude: 11.8333, longitude: 13.15 } },
  { slug: "cross-river", name: "Cross River", coords: { latitude: 4.9589, longitude: 8.3269 } },
  { slug: "delta", name: "Delta", coords: { latitude: 6.2059, longitude: 6.7326 } },
  { slug: "ebonyi", name: "Ebonyi", coords: { latitude: 6.3249, longitude: 8.1137 } },
  { slug: "edo", name: "Edo", coords: { latitude: 6.335, longitude: 5.6037 } },
  { slug: "ekiti", name: "Ekiti", coords: { latitude: 7.621, longitude: 5.2213 } },
  { slug: "enugu", name: "Enugu", coords: { latitude: 6.5244, longitude: 7.5106 } },
  { slug: "fct", name: "FCT (Abuja)", coords: { latitude: 9.0765, longitude: 7.3986 } },
  { slug: "gombe", name: "Gombe", coords: { latitude: 10.2897, longitude: 11.1673 } },
  { slug: "imo", name: "Imo", coords: { latitude: 5.484, longitude: 7.0351 } },
  { slug: "jigawa", name: "Jigawa", coords: { latitude: 11.757, longitude: 9.3384 } },
  { slug: "kaduna", name: "Kaduna", coords: { latitude: 10.5222, longitude: 7.4383 } },
  { slug: "kano", name: "Kano", coords: { latitude: 12.0022, longitude: 8.592 } },
  { slug: "katsina", name: "Katsina", coords: { latitude: 12.9908, longitude: 7.6018 } },
  { slug: "kebbi", name: "Kebbi", coords: { latitude: 12.4534, longitude: 4.1994 } },
  { slug: "kogi", name: "Kogi", coords: { latitude: 7.8023, longitude: 6.7333 } },
  { slug: "kwara", name: "Kwara", coords: { latitude: 8.4966, longitude: 4.5426 } },
  { slug: "lagos", name: "Lagos", coords: { latitude: 6.5244, longitude: 3.3792 } },
  { slug: "nasarawa", name: "Nasarawa", coords: { latitude: 8.4939, longitude: 8.5169 } },
  { slug: "niger", name: "Niger", coords: { latitude: 9.6139, longitude: 6.5569 } },
  { slug: "ogun", name: "Ogun", coords: { latitude: 7.1475, longitude: 3.3619 } },
  { slug: "ondo", name: "Ondo", coords: { latitude: 7.2571, longitude: 5.2058 } },
  { slug: "osun", name: "Osun", coords: { latitude: 7.7719, longitude: 4.5561 } },
  { slug: "oyo", name: "Oyo", coords: { latitude: 7.3775, longitude: 3.947 } },
  { slug: "plateau", name: "Plateau", coords: { latitude: 9.8965, longitude: 8.8583 } },
  { slug: "rivers", name: "Rivers", coords: { latitude: 4.8156, longitude: 7.0498 } },
  { slug: "sokoto", name: "Sokoto", coords: { latitude: 13.0059, longitude: 5.2476 } },
  { slug: "taraba", name: "Taraba", coords: { latitude: 8.8833, longitude: 11.3667 } },
  { slug: "yobe", name: "Yobe", coords: { latitude: 11.7469, longitude: 11.9609 } },
  { slug: "zamfara", name: "Zamfara", coords: { latitude: 12.1704, longitude: 6.6641 } },
];
