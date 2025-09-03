import { useEffect, useState } from "react";
import NewsItem from "./NewsItem";

const NewsBoard = ({category}) => {

    const [articles,setArticles] = useState([])
    const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`
    const fetchData = async () => {
        const response = await fetch(apiUrl)
        const data = await response.json()
        setArticles(data.articles)
        console.log(data.articles)
    }
    useEffect(() => {
        fetchData();
    },[category])

    return (
        <div className="mt-5 p-4">
            <h2 className="text-center mt-3 text-light">Latest <span className="badge bg-danger" >News</span></h2>
            <div className="container my-4">
                <div className="row justify-content-center">
                    {articles.length !== 0 ? (
                    articles.map((e, i) => (
                        <div key={i} className="col-md-3 d-flex justify-content-center mb-4">
                        <NewsItem
                            title={e.title}
                            desc={e.description}
                            image={e.urlToImage}
                            url={e.url}
                        />
                        </div>
                    ))
                    ) : (
                        <div className="spinner-border text-light" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
}

export default NewsBoard;
