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
  const [reference, setReference] = useState(new Map());
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [limit, setLimit] = useState(5);
  const [total, setTotal] = useState(0);
  // const [loading, setLoading] = useState(false);

  useEffect(() => {
    // setLoading(true);

    if (reference.has(currentPage)) {
      setData(reference.get(currentPage));
    } else {
      getProductsData(limit, currentPage)
        .then((data) => {
          const productResponse = ProductsResponseModel(data);
          const formattedData = ProductListDataModel(productResponse.data);
          setData(formattedData);
          setTotal(productResponse.total);
          // const obj = {};
          // obj[currentPage] = formattedData;
          // setReference({ ...reference, ...obj });
          // if (total === 0) {
          //   setTotal(productResponse.total);
          // }
          setReference(prev=>{
            const newMap = new Map(prev);
            newMap.set(currentPage, formattedData);
            return newMap;
          })
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          // setLoading(false)
        });
    }
  }, [currentPage, limit, reference]);

  // useEffect(() => {
  //   setReference((prev) => {
  //     if (!prev[currentPage]) {
  //       prev[currentPage] = data;
  //     }
  //     return { ...prev };
  //   })
  // }, [currentPage, data])

  useEffect(() => {
    const totalPages =
      Math.ceil(total / limit) === 0 ? 1 : Math.ceil(total / limit);
    setTotalPage(totalPages);
  }, [limit, total]);

  useEffect(() => {
    setReference(new Map());
    setCurrentPage(1);
  }, [limit]);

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
        <button type="button" onClick={() => handlePageClick(i + 1)} key={i}>
          {i + 1}
        </button>,
      );
    }
    return buttonArr;
  };

  const handleSelectChange = (event) => {
    setLimit(Number(event.target.value));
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
          {" "}
          Previous
        </button>
        {paginationButtons()}
        <button
          type="button"
          disabled={currentPage === totalPage}
          onClick={handleNextClick}
        >
          {" "}
          Next
        </button>
      </section>
    </>
  );
}

export default App;
