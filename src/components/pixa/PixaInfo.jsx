import React from "react";

export default function PixaInfo(props) {
  let items = props.item;

  return (
    <div className="d-flex flex-wrap">
      {items.length > 0 ? (
        items.map((item) => (
          <div key={item.id} className="card m-2" style={{ width: "18rem" }}>
            {item.webformatURL && (
              <img
                src={item.webformatURL}
                className="card-img-top"
                alt={item.tags}
              />
            )}
            <div className="card-body">
              <h5 className="card-title">{item.user || "Unknown"}</h5>
              <p className="card-text">{item.tags || ""}</p>
              {item.pageURL && (
                <a
                  href={item.pageURL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-info"
                >
                  View
                </a>
              )}
            </div>
          </div>
        ))
      ) : (
        <div
          style={{ width: "5rem", height: "5rem" }}
          className="spinner-border text-primary"
          role="status"
        >
          <span className="sr-only"></span>
        </div>
      )}
    </div>
  );
}
