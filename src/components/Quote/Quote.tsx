import { Sparkles, Quote as QuoteIcon, RefreshCcw } from "lucide-react";
import "./quote.css";
import { useEffect, useState } from "react";
import Loader from "../Loader";

interface QuoteType {
  quote: string;
  author: string;
}

interface ApiResponse {
  data: QuoteType[];
}

const Quote = () => {
  const [quote, setQuote] = useState<null | QuoteType>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<null | string>(null);

  const fetchQuote = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://quotesapi.prayushadhikari.com.np/api/quotes/random",
      );

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data: ApiResponse = await response.json();
      setQuote(data.data[0]);
      console.log(data.data[0]);
    } catch (err) {
      setError("An error occured");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const firstTwoNames = quote?.author
    .replace(/,/g, "")
    .split(/\s+/)
    .slice(0, 2)
    .join(" ");

  return (
    <section className="quote-card top-card">
      <div className="sparkles">
        <Sparkles fill="#7E59F5" color="#7E59F5" size={20} />
      </div>
      <div>
        <QuoteIcon
          fill="#7E59F5"
          color="#7E59F5"
          size={28}
          className="quote-icon"
        />
      </div>
      <div className="body">
        {loading && <Loader />}
        {!loading && quote && (
          <div>
            <p className={quote.quote.length > 150 ? 'quote-text lg-quote' : 'quote-text small-quote' }>{quote.quote}</p>
            <p className="subtext">
              - {firstTwoNames}
            </p>
          </div>
        )}

        <button className="new-qt" onClick={fetchQuote}>
          <RefreshCcw color="#7E59F5" size={20} />
          <p className="subtext">New Quote</p>
        </button>
      </div>
    </section>
  );
};

export default Quote;
