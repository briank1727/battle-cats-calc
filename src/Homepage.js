import React, { useEffect, useState } from "react";
import { types } from "./Constants";
import { useNavigate } from "react-router-dom";
const Homepage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cats, setCats] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/w/index.php?title=Cat_Dictionary&action=raw")
      .then((response) => response.text())
      .then((data) => {
        setData(data);
      })
      .catch((error) => setError(error))
      .finally((e) => setLoading(false));
  }, []);

  useEffect(() => {
    if (!data) return;
    const newData = data.split("\n");
    const newCats = {};
    types.forEach((type) => {
      newCats[type] = [];
    });
    let lineIndex = 0;
    const addCats = (type, line) => {
      if (
        line.indexOf("{{CDict") !== -1 &&
        line.indexOf("<!--Removed-->") === -1
      ) {
        const trimmedLine = line.substring(
          line.indexOf("{{CDict") + 8,
          line.indexOf("}}")
        );
        const catData = trimmedLine.split("|");
        catData.forEach((cat) => {
          newCats[type].push(cat);
        });
      }
    };
    while (newData[lineIndex] !== "Normal=") lineIndex++;
    while (newData[lineIndex] !== "|-|Special=") {
      addCats("Normal", newData[lineIndex]);
      lineIndex++;
    }
    while (newData[lineIndex] !== "|-|Rare=") {
      addCats("Special", newData[lineIndex]);
      lineIndex++;
    }
    while (newData[lineIndex] !== "|-|Super Rare=") {
      addCats("Rare", newData[lineIndex]);
      lineIndex++;
    }
    while (newData[lineIndex] !== "|-|Uber Rare=") {
      addCats("Super Rare", newData[lineIndex]);
      lineIndex++;
    }
    while (newData[lineIndex] !== "|-|Legend Rare=") {
      addCats("Uber Rare", newData[lineIndex]);
      lineIndex++;
    }
    while (lineIndex < newData.length) {
      addCats("Legend Rare", newData[lineIndex]);
      lineIndex++;
    }

    types.forEach((type) => {
      newCats[type].sort();
    });
    setCats(newCats);
  }, [data]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Battle Cats Calculator</h1>
      <div>
        {cats["Normal"] &&
          types.map((type) => {
            return (
              <div key={type}>
                <h2>{type}</h2>
                {cats[type].map((cat) => {
                  return (
                    <button
                      key={cat}
                      onClick={() =>
                        navigate(
                          `/cat/${cat.replaceAll(" ", "_")}_(${type.replaceAll(
                            " ",
                            "_"
                          )}_Cat)
                          `
                        )
                      }
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Homepage;
