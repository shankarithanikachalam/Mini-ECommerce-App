
import React, { useEffect } from 'react'
import { Fragment } from "react";
import.meta.env;
import ProductCard from "../components/ProductCard";
import { useSearchParams } from 'react-router-dom';
export default function Home() {
    const [products, setProducts] = React.useState([]);
    const [searchParams, setSearchParams] = useSearchParams();
    useEffect(() => {
        try {
            fetch(import.meta.env.VITE_REACT_APP_API_URL + "/products?" + searchParams)
                .then(res => res.json())
                .then(res => setProducts(res.products))
        } catch (err) {
            console.log(err);
        }
    }, [searchParams])
    return (
        <Fragment>
            <h1 id="products_heading">Latest Products</h1>
            <section id="products" className="container mt-5">
                <div className="row">
                    {products.map(products => <ProductCard products={products} />)}
                </div>
            </section>
        </Fragment>
    );
}