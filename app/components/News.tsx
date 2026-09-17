const News = ({
  countryNews,
  newsArticles,
}: {
  countryNews: any;
  newsArticles: any[];
}) => {
  return (
    <>
      {countryNews.isLoading ? (
        <p className="text-slate-400">Loading news...</p>
      ) : countryNews.isError ? (
        <p className="text-rose-300">News is currently unavailable.</p>
      ) : newsArticles.length === 0 ? (
        <p className="text-slate-400">No recent news found.</p>
      ) : (
        <div className="news-marquee" aria-label="Latest country news">
          <div className="news-marquee__track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="news-marquee__group"
                aria-hidden={copy === 1}
              >
                {newsArticles.map((article, index) => {
                  const imageUrl = article.urlToImage || article.image;

                  return (
                    <a
                      key={`${copy}-${article.url || article.title}-${index}`}
                      href={article.url}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={copy === 1 ? -1 : undefined}
                      className="group w-[50vw] shrink-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70 transition hover:border-blue-500 sm:w-[45vw] lg:w-[31rem]"
                    >
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt=""
                          className="h-40 w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-40 items-center justify-center bg-slate-800 text-sm text-slate-400">
                          No image available
                        </div>
                      )}
                      <p className="p-4 text-base font-medium leading-snug text-slate-100">
                        {article.title || "Untitled article"}
                      </p>
                    </a>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default News;