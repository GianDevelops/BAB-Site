/** Neighborhoods and ZIP codes for each city page. Kendall sets its own on its page. */
export const areaLocal: Record<string, { neighborhoods: string[]; zips: string[] }> = {
  "south-miami": {
    neighborhoods: ["Downtown South Miami", "Sunset Drive", "High Pines", "Ponce-Davis", "Glenvar Heights"],
    zips: ["33143", "33155"],
  },
  "coral-gables": {
    neighborhoods: ["Miracle Mile", "North Gables", "Granada", "Riviera", "Cocoplum", "Gables by the Sea", "University of Miami area"],
    zips: ["33134", "33143", "33146", "33156"],
  },
  doral: {
    neighborhoods: ["Downtown Doral", "Doral Isles", "Doral Park", "Costa del Sol", "Islands of Doral"],
    zips: ["33122", "33166", "33172", "33178"],
  },
  hialeah: {
    neighborhoods: ["East Hialeah", "West Hialeah", "Palm Springs", "Westland", "Hialeah Gardens"],
    zips: ["33010", "33012", "33013", "33014", "33016", "33018"],
  },
  homestead: {
    neighborhoods: ["Downtown Homestead", "Keys Gate", "Waterstone", "Oasis", "Naranja", "Leisure City", "Redland", "Florida City"],
    zips: ["33030", "33031", "33032", "33033", "33034", "33035"],
  },
  "miami-beach": {
    neighborhoods: ["South Beach", "Mid-Beach", "North Beach", "Bayshore", "Normandy Isles", "Venetian Islands", "Sunset Islands"],
    zips: ["33139", "33140", "33141"],
  },
  "miami-lakes": {
    neighborhoods: ["Miami Lakes Town Center", "Royal Oaks", "Loch Lomond", "Lake Patricia", "Lake Hilda", "Palm Springs North"],
    zips: ["33014", "33016", "33018"],
  },
  "palmetto-bay": {
    neighborhoods: ["Old Cutler Road", "Cutler", "East Perrine", "Deering Estate area", "Coral Reef Park area"],
    zips: ["33157", "33158", "33176"],
  },
  pinecrest: {
    neighborhoods: ["North Pinecrest", "Suniland", "Pinecrest Gardens area", "Old Cutler Road"],
    zips: ["33156"],
  },
  "cutler-bay": {
    neighborhoods: ["Cutler Ridge", "Saga Bay", "Lakes by the Bay", "Whispering Pines", "Bel Aire", "Cutler Cay"],
    zips: ["33157", "33189", "33190"],
  },
  dadeland: {
    neighborhoods: ["Downtown Dadeland", "Dadeland North", "Dadeland South", "Kendall Drive", "Snapper Creek"],
    zips: ["33143", "33156", "33176"],
  },
  "west-kendall": {
    neighborhoods: ["The Hammocks", "Kendale Lakes", "Country Walk", "The Crossings", "Kendall West", "Three Lakes"],
    zips: ["33183", "33185", "33186", "33193", "33196"],
  },
};
