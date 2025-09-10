import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const CatPage = () => {
  const { name } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log(name);
    if (!name) return;
    fetch(`/api/w/index.php?title=${name}&action=raw`)
      .then((response) => response.text())
      .then((data) => {
        setData(data);
      })
      .catch((error) => setError(error))
      .finally((e) => setLoading(false));
  }, [name]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <p>{data}</p>
    </div>
  );
};

export default CatPage;
