export default function HomePage() {
  return (
    <>
      <div className={"flex flex-1 items-center"}>
        {"\n        "}
        <div
          className={"mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16"}
        >
          {"\n          "}
          <section className={"max-w-2xl"}>
            {"\n            "}
            <h1 className={"text-3xl font-bold tracking-tight sm:text-4xl"}>
              {"\n              Next Level Web Development Notes\n            "}
            </h1>
            {"\n            "}
            <a
              className={
                "mt-6 inline-flex h-10 items-center rounded-full border border-zinc-200 bg-white/80 px-4 text-sm font-medium text-zinc-900 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-50 dark:hover:border-zinc-700"
              }
              href={"/docs"}
            >
              {"View notes"}
            </a>
            {"\n          "}
          </section>
          {"\n          "}
          <section>
            {"\n            "}
            <div className={"flex items-end justify-between gap-4"}>
              {"\n              "}
              <h2 className={"text-lg font-semibold"}>
                {"My Open Source Projects"}
              </h2>
              {"\n            "}
            </div>
            {"\n            "}
            <div className={"mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"}>
              {"\n              "}
              <a
                href={"https://xenon.eshayat.com"}
                target={"_blank"}
                rel={"noreferrer"}
                className={
                  "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                }
              >
                <div>
                  {"\n                  "}
                  <h3 className={"text-base font-semibold"}>{"Xenon"}</h3>
                  {"\n                  "}
                  <p
                    className={
                      "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                    }
                  >
                    {
                      "\n                    GitHub with Raycast and Twitter\n                  "
                    }
                  </p>
                  {"\n                "}
                </div>
              </a>
              <a
                href={"https://mail.eshayat.com"}
                target={"_blank"}
                rel={"noreferrer"}
                className={
                  "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                }
              >
                <div>
                  {"\n                  "}
                  <h3 className={"text-base font-semibold"}>{"Remail"}</h3>
                  {"\n                  "}
                  <p
                    className={
                      "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                    }
                  >
                    {
                      "\n                    Email client for Resend\n                  "
                    }
                  </p>
                  {"\n                "}
                </div>
              </a>
              <a
                href={"https://esyt.eshayat.com"}
                target={"_blank"}
                rel={"noreferrer"}
                className={
                  "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                }
              >
                <div>
                  {"\n                  "}
                  <h3 className={"text-base font-semibold"}>{"ESYT"}</h3>
                  {"\n                  "}
                  <p
                    className={
                      "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                    }
                  >
                    {
                      "\n                    Automated React project scaffolding tool\n                  "
                    }
                  </p>
                  {"\n                "}
                </div>
              </a>
              <a
                href={"https://markdown.eshayat.com"}
                target={"_blank"}
                rel={"noreferrer"}
                className={
                  "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                }
              >
                <div>
                  {"\n                  "}
                  <h3 className={"text-base font-semibold"}>{"MarkDown"}</h3>
                  {"\n                  "}
                  <p
                    className={
                      "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                    }
                  >
                    {
                      "\n                    Markdown preview utility tool\n                  "
                    }
                  </p>
                  {"\n                "}
                </div>
              </a>
              <a
                href={"https://github.com/ESHAYAT102/skater"}
                target={"_blank"}
                rel={"noreferrer"}
                className={
                  "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                }
              >
                <div>
                  {"\n                  "}
                  <h3 className={"text-base font-semibold"}>{"Skater"}</h3>
                  {"\n                  "}
                  <p
                    className={
                      "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                    }
                  >
                    {
                      "\n                    TUI for skate (by Charm)\n                  "
                    }
                  </p>
                  {"\n                "}
                </div>
              </a>
              <a
                href={"https://github.com/ESHAYAT102/milo"}
                target={"_blank"}
                rel={"noreferrer"}
                className={
                  "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                }
              >
                <div>
                  {"\n                  "}
                  <h3 className={"text-base font-semibold"}>{"Milo"}</h3>
                  {"\n                  "}
                  <p
                    className={
                      "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                    }
                  >
                    {
                      "\n                    CLI email client (for Resend)\n                  "
                    }
                  </p>
                  {"\n                "}
                </div>
              </a>
              <a
                href={"https://github.com/ESHAYAT102/moonify"}
                target={"_blank"}
                rel={"noreferrer"}
                className={
                  "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                }
              >
                <div>
                  {"\n                  "}
                  <h3 className={"text-base font-semibold"}>{"Moonify"}</h3>
                  {"\n                  "}
                  <p
                    className={
                      "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                    }
                  >
                    {
                      "\n                    CLI moon phase calendar\n                  "
                    }
                  </p>
                  {"\n                "}
                </div>
              </a>
              <a
                href={"https://github.com/ESHAYAT102/archon"}
                target={"_blank"}
                rel={"noreferrer"}
                className={
                  "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                }
              >
                <div>
                  {"\n                  "}
                  <h3 className={"text-base font-semibold"}>{"Archon"}</h3>
                  {"\n                  "}
                  <p
                    className={
                      "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                    }
                  >
                    {
                      "\n                    Automated setup script for Omarchy\n                  "
                    }
                  </p>
                  {"\n                "}
                </div>
              </a>
              <a
                href={"https://github.com/ESHAYAT102/argus"}
                target={"_blank"}
                rel={"noreferrer"}
                className={
                  "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md active:translate-y-1 active:shadow-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
                }
              >
                <div>
                  {"\n                  "}
                  <h3 className={"text-base font-semibold"}>{"Argus"}</h3>
                  {"\n                  "}
                  <p
                    className={
                      "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                    }
                  >
                    {
                      "\n                    .env manager in the CLI\n                  "
                    }
                  </p>
                  {"\n                "}
                </div>
              </a>
              {"\n            "}
            </div>
            {"\n          "}
          </section>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
    </>
  );
}
