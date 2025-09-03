import img from "../assets/news.png"
const NewsItem = ({title,desc,image,url}) => {
    console.log(image)
    return (
        <div className="card bg-dark text-light h-100 shadow-sm" style={{ width: "18rem" }}>
            <img src={image?image:img} className="card-img-top" alt={title} style={{ height: "180px", objectFit: "cover" }} />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{title}</h5>
                <p className="card-text flex-grow-1">{desc}</p>
                <a href={url} className="btn btn-primary mt-auto">Read more</a>
            </div>
        </div>

    );
}

export default NewsItem;
