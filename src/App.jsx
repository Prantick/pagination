import { useState, useEffect } from "react";

import "./App.css";
import { getProductsData } from "./service";
import {
  ProductListDataModel,
  ProductModel,
  ProductsResponseModel,
} from "./models";

function App() {
  const [data, setData] = useState([]);
  const [reference, setReference] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [limit, setLimit] = useState(5);
  const [total, setTotal] = useState(0);
  // const [loading, setLoading] = useState(false);

  useEffect(() => {
    // setLoading(true);
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;

    const maxIndexToCheck = total > 0 && endIndex > total ? total : endIndex;

    let hasAllData = true;
    const storeItems = [];

    for (let i = startIndex; i < maxIndexToCheck; i++) {
      if (reference[i]) {
        storeItems.push(reference[i]);
      } else {
        hasAllData = false;
        break;
      }
    }

    if (hasAllData && maxIndexToCheck > startIndex) {
      setData(storeItems);
    } else {
      getProductsData(limit, currentPage)
        .then((data) => {
          const productResponse = ProductsResponseModel(data);
          const formattedData = ProductListDataModel(productResponse.data);
          setData(formattedData);

          setReference((prev) => {
            const updateStoreItems = { ...prev };
            formattedData.forEach((item, index) => {
              updateStoreItems[startIndex + index] = item;
            });
            return updateStoreItems;
          });
          if (total === 0) {
            setTotal(productResponse.total);
          }
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          // setLoading(false)
        });
    }
  }, [currentPage, limit, total]);

  useEffect(() => {
    if (total > 0) {
      const totalPages = Math.ceil(total / limit);
      setTotalPage(totalPages);
    }
  }, [limit, total]);

  const handlePreviousClick = () => {
    setCurrentPage((prev) => prev - 1);
  };
  const handleNextClick = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const paginationButtons = () => {
    const buttonArr = [];
    for (let i = 0; i < totalPage; i++) {
      buttonArr.push(
        <button
          type="button"
          onClick={() => handlePageClick(i + 1)}
          key={i}
          disabled={currentPage === i + 1}
        >
          {i + 1}
        </button>,
      );
    }
    return buttonArr;
  };

  const handleSelectChange = (event) => {
    setLimit(Number(event.target.value));
    setCurrentPage(1);
  };

  return (
    <>
      <div>Products</div>
      <ul>
        {/* {loading && <>Loading.....</>} */}
        {data.length > 0 &&
          data.map((data) => {
            const product = ProductModel(data);
            return <li key={product.id}>{product.brand}</li>;
          })}
      </ul>
      <section className="pagination">
        <select onChange={(e) => handleSelectChange(e)}>
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={handlePreviousClick}
        >
          Previous
        </button>
        {paginationButtons()}
        <button
          type="button"
          disabled={currentPage >= totalPage || totalPage === 0}
          onClick={handleNextClick}
        >
          Next
        </button>
      </section>
    </>
  );
}

export default App;
