// src/hooks/useCollections.js

import { useEffect, useMemo, useState } from "react";
import { categories } from "@/constants/categories";

import { getCollections } from "@/api/service.collection";
// import { getCollections } from "@/api/service.collection.localDB";
import { useErrorMessage } from "./useErrorMessage";

const useCollections = () => {
  const showErrorMessage = useErrorMessage();

  const [searchValue, setSearchValue] = useState("");
  const [collections, setCollections] = useState([]);
  const [categoryId, setCategoryId] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setIsLoading(true);

        const data = await getCollections(categoryId, page);
        console.log(data);
        setCollections(data.items);
      } catch (err) {
        console.warn(err);

        showErrorMessage();
      } finally {
        setIsLoading(false);
      }
    };
    fetchCollections();
  }, [categoryId, page]);

  const filteredCollections = useMemo(() => {
    const query = searchValue.toLowerCase();

    return collections.filter((collection) =>
      collection.name.toLowerCase().includes(query),
    );
  }, [collections, searchValue]);

  return {
    collections,
    searchValue,
    setSearchValue,
    filteredCollections,
    categoryId,
    setCategoryId,
    categories,

    isLoading,

    page,
    setPage,
  };
};

export default useCollections;
