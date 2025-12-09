import { format, isValid, parseISO } from 'date-fns';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useEffect, useState } from "react";
import CodeTablesService from "@/services/codeTables/CodeTablesService";

export const createPageUrl = (pageName: string, params: Record<string, any> = {}) => {
  const baseUrl = `/${pageName}`;
  const searchParams = new URLSearchParams(params);
  const queryString = searchParams.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
};

export const formatDate = (dateString: string | null | undefined) => {
  if (!dateString) return "-";
  try {
    const date = parseISO(dateString);
    return isValid(date) ? format(date, "dd.MM.yyyy") : dateString;
  } catch {
    return dateString;
  }
};

export const formatDateForInput = (dateString: string | null | undefined) => {
  if (!dateString) return "";
  try {
    const date = parseISO(dateString);
    return isValid(date) ? format(date, "yyyy-MM-dd") : "";
  } catch {
    return "";
  }
};

export const formatCurrency = (amount: number | null | undefined, currency: string = '₪') => {
  if (typeof amount !== 'number') return '-';
  return `${amount.toLocaleString()}${currency}`;
};

export const getBooleanText = (value: boolean | null | undefined) => 
  typeof value === "boolean" ? (value ? "כן" : "לא") : "-";

export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export function toCrmDate(dateString: string | null | undefined) {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return null;
  return `/Date(${date.getTime()})/`;
}

export function fromCrmDate(crmDate: string | null | undefined) {
  if (!crmDate) return null;
  // פורמט צפוי: "/Date(1754978400000)/"
  const match = /\/Date\((\d+)\)\//.exec(crmDate);
  if (!match) return null;
  return new Date(parseInt(match[1], 10)).toISOString();
}

export const useOptions = () => {
  const [options, setOptions] = useState({
    genderOptions: [],
    idTypeOptions: [],
    statusOptions: [],
    customerTypeOptions: [],
    entityTypeOptions: [],
    PositionTypeOptions: [],
    CountryOptions: [],
    Communication_TypesOptions: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        // Replace with your actual API call
        const opts = await CodeTablesService.getCodeTables();
        if (opts) {
          const filteredStatusOptions =
            opts.statusOptions
              ?.filter((opt: any) => opt.value !== "99")
              ?.filter(
                (opt: any, index: number, self: any[]) =>
                  index === self.findIndex((o: any) => o.value === opt.value)
              ) || [];

          setOptions({
            ...opts,
            statusOptions: filteredStatusOptions,
          });
          //console.log("Fetched options:", opts);
        }
      } catch (error) {
        console.error("Error fetching options:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOptions();
  }, []);

  return { options, loading };
};

