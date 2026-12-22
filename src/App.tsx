import "./App.css";
import { useState, useEffect } from "react";
import type { Run, RunFilter } from "./types/run";
import { fetchRuns } from "./services/runs";
import { RunList } from "./components/RunList/RunList";
import { RunFilters } from "./components/RunFilters/RunFilters";
import { RunDetails } from "./components/RunDetails/RunDetails";
import { Header } from "./components/Header/Header";
import { RunState } from "./components/RunState/RunState";

function App() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [query, setQuery] = useState<string>("");
  const [filter, setFilter] = useState<RunFilter>("all");
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);
  
  function loadRuns(fail = false) {
    let ignore = false;
  
    fetchRuns(fail)
      .then((data) => {
        if (ignore) return;
  
        setRuns(data);
        setState("ready");
      })
      .catch(() => {
        if (!ignore) {
          setState("error");
        }
      });
  
    return () => {
      ignore = true;
    };
  }

  function handleRetry() {
    setState("loading");
    loadRuns();
  }

  function handleResetFilters() {
    setQuery("");
    setFilter("all");
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shouldFail = params.get("error") === "1";
  
    return loadRuns(shouldFail);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const searchedRuns = runs.filter((run) => {
    return (
      run.name.toLowerCase().includes(normalizedQuery) ||
      run.repository.toLowerCase().includes(normalizedQuery)
    );
  });

  const filteredRuns = searchedRuns.filter((run) => {
    return filter === "all" || run.status === filter;
  });

  return (
    <>
      <Header />

      <main className="container runs-page">
        <div className="runs-page__heading">
          <span className="runs-page__label">
            Agent activity
          </span>

          <h1 className="runs-page__title">Runs.</h1>

          <p className="runs-page__description">
            Monitor and inspect your AI agent executions.
          </p>
        </div>

        <RunFilters
          runs={searchedRuns}
          query={query}
          setQuery={setQuery}
          filter={filter}
          setFilter={setFilter}
        />

        {state === "loading" && (
          <RunState
            title="Loading runs..."
            isLoading
          />
        )}

        {state === "error" && (
          <RunState
            title="Failed to load runs"
            description="Something went wrong. Please try again."
            actionLabel="Retry"
            onAction={handleRetry}
            isError
          />
        )}

        {state === "ready" && (
          filteredRuns.length > 0 ? (
            <RunList
              runs={filteredRuns}
              onSelect={setSelectedRun}
            />
          ) : (
            <RunState
              title="No runs found"
              description="Try changing your search or filters."
              actionLabel="Reset filters"
              onAction={handleResetFilters}
            />
          )
        )}
      </main>
      {selectedRun && (
        <RunDetails
          run={selectedRun}
          onClose={() => setSelectedRun(null)}
        />
      )}
    </>
  );
}

export default App
