// SearchResults.jsx
import React from "react";
import { motion } from "framer-motion";
import EntityCard from "@/components/common/EntityCard";

export default function SearchResults({ results, searchType, onSelect }) {
//  console.log("results :", results);
  return (
    <div className="p-4 bg-gray-50 -xl">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        תוצאות חיפוש ({results.length})
      </h2>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {results.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: index * 0.05 },
              }}
            >
              <EntityCard
                entity={item}
                entityType={searchType}
                onSelect={onSelect}
                openInNewPage={true}
              />
            </motion.div>
          ))}
        </div>
      ) : !loading ? (
        <p className="text-red-600 text-center py-8">
          לא נמצאו תוצאות עבור החיפוש.
        </p>
      ) : null}
    </div>
  );
}
