import { Users, Building, CreditCard, Banknote } from "lucide-react";

export const SEARCH_TYPES = {
  CUSTOMER: "customer",
  AGENT: "agent",
};

export const SUB_SEARCH_TYPES = {
  CUSTOMER: ["name_id", "phone", "card"],
  AGENT: ["marketer_name_id"],
};

export const SEARCH_LABELS = {
  customer: "לקוח",
  agent: "משווק",
};

export const STATS_CARDS = [
  {
    key: "activeCustomers",
    title: "לקוחות פעילים",
    icon: Users,
    color: "bg-gradient-to-br from-blue-500 to-blue-600",
  },
  {
    key: "activeAgents",
    title: "משווקים פעילים",
    icon: Building,
    color: "bg-gradient-to-br from-purple-500 to-purple-600",
  },
  {
    key: "activeCards",
    title: "כרטיסים פעילים",
    icon: CreditCard,
    color: "bg-gradient-to-br from-green-500 to-green-600",
  },
  {
    key: "monthlyCommissions",
    title: "עמלות החודש",
    icon: Banknote,
    color: "bg-gradient-to-br from-orange-500 to-red-500",
  },
];

export function buildSearchParams(searchType: string, subSearchType: string, values: any) {
  const params: any = {};

  if (searchType === "customer") {
    params.entitytype = 4; // לקוח
    if (subSearchType === "name_id") {
      if (values.name) params.name = values.name;
      if (values.idNumber) params.id_number = values.idNumber;
    } else if (subSearchType === "phone") {
      if (values.phone) params.phone = values.phone;
    } else if (subSearchType === "card") {
      if (values.cardNumber) params.card_number = values.cardNumber;
      if (values.Token) params.token = values.Token;
    }
  } else if (searchType === "agent") {
    params.entitytype = 2; // משווק
    if (subSearchType === "marketer_name_id") {
      if (values.marketerName) params.name = values.marketerName;
      if (values.companyId) params.id_number = values.companyId;
    }
  }

  return params;
}

export function handleSearchResponse(
  data: any,
  searchType: string,
  setResults: (results: any[]) => void,
  setError: (error: string) => void,
  setSearchParams: (params: any) => void,
  params: any
) {
  if (data.success) {
    setSearchParams(params);
    if (data.results.length === 0) {
      setError("לא נמצאו תוצאות.");
      setResults([]);
    } else if (data.results.length === 1) {
      const entity = data.results[0];

      const entityId = entity.id || entity.id_entity;
      const newPageUrl = `${window.location.origin}/search?id=${entityId}&type=${searchType}`;
      window.open(newPageUrl, "_blank");
      setResults([]);
    } else {
      setResults(data.results);
    }
  } else {
    setError("אירעה שגיאה בחיפוש.");
    setResults([]);
  }
}

export function handleSearchError(err: any, setError: (error: string) => void, setResults: (results: any[]) => void) {
  console.error(err);
  setError("אירעה שגיאה קריטית בחיפוש.");
  setResults([]);
}

