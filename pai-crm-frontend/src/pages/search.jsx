import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/layout/Layout";
import SearchPageHeader from "@/components/features/search/SearchPageHeader";
import SearchForm from "@/components/features/search/SearchForm";
import QuickAccess from "@/components/features/search/QuickAccess";
import SearchResults from "@/components/features/search/Results";
import { buildSearchParams, handleSearchError } from "@/lib/searchUtils";
import { useNavigate } from "react-router-dom";
import EntitiesService from "@/services/entities/EntitiesService";

export default function Search() {
  const navigate = useNavigate();
  const [searchType, setSearchType] = useState("customer");
  const [subSearchType, setSubSearchType] = useState("name_id");
  const [values, setValues] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    setValues({});
    setError("");
    setResults([]);
    setSearched(false);
    setSubSearchType(
      searchType === "customer" ? "name_id" : "marketer_name_id"
    );
  }, [searchType]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResults([]);
    setSearched(true);

    const params = buildSearchParams(searchType, subSearchType, values);

    if (Object.values(params).every((v) => !v || String(v).trim() === "")) {
      setError("נא למלא לפחות שדה חיפוש אחד.");
      setLoading(false);
      setSearched(false);
      return;
    }

    try {
      const data = await EntitiesService.search(params);

      if (data.success) {
        // סינון לפי סוג ישות
        const filteredResults = data.results.filter((e) => {
          if (searchType === "customer") return e.entity_type_id === 4; // ID לקוח
          if (searchType === "agent") return e.entity_type_id === 2; // ID משווק
          return true;
        });

        const resultsWithId = filteredResults.map((e) => ({
          ...e,
          id: e.id || e.id_entity,
          first_name: e.first_name || e.private_name || "",
          last_name: e.last_name || e.family_name || "",
        }));

        setResults(resultsWithId);
      } else {
        setError(data.message);
      }
    } catch (err) {
      handleSearchError(err, setError, setResults);
    } finally {
      setLoading(false);
    }
  };

  const handleNewSearch = () => {
    setSearchType("customer");
    setSubSearchType("name_id");
    setValues({});
    setError("");
    setResults([]);
    setSearched(false);
  };

  const handleSelectEntity = (entity) => {
    const entityId = entity.id || entity.id_entity;
    navigate(`/entity/${searchType}/${entityId}`);
  };

  return (
    <Layout>
      <div className="flex flex-col h-full bg-gray-50">
        <SearchPageHeader>
          <div className="mb-6">
            <SearchForm
              searchType={searchType}
              subSearchType={subSearchType}
              values={values}
              loading={loading}
              error={error}
              onChange={handleInputChange}
              onSearch={handleSearch}
              onNewSearch={handleNewSearch}
              setSearchType={setSearchType}
              setSubSearchType={setSubSearchType}
            />
          </div>
        </SearchPageHeader>

        <div className="flex-1 p-6">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-16 text-gray-500"
              >
                <p className="text-lg font-medium">טוען תוצאות...</p>
              </motion.div>
            ) : results.length > 0 ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <SearchResults
                  results={results}
                  searchType={searchType}
                  onSelect={handleSelectEntity}
                />
              </motion.div>
            ) : searched ? (
              <motion.div
                key="no-results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-16 text-gray-500"
              >
                <p className="text-lg font-medium">לא נמצאו תוצאות</p>
                <p className="text-sm text-gray-400">
                  נסה לשנות את פרטי החיפוש
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="initial"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <QuickAccess navigate={navigate} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
