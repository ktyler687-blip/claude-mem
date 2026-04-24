import { performance } from 'perf_hooks';

// Simulate typical payload sizes for search intersection
const SIZES = [100, 1000, 10000];
const ITERATIONS = 100;

function generateData(size: number) {
  // Generate random metadata IDs (e.g., from SQLite)
  const metadataIds = Array.from({ length: size }, () => Math.floor(Math.random() * size * 2));

  // Generate chroma IDs (some overlap, some duplicates to simulate vector search results)
  const chromaIds = Array.from({ length: size }, () => Math.floor(Math.random() * size * 2));

  return { metadataIds, chromaIds };
}

// Old O(n^2) implementation
function intersectIncludes(metadataIds: number[], chromaIds: number[]): number[] {
  const metadataSet = new Set(metadataIds);
  const rankedIds: number[] = [];

  for (const chromaId of chromaIds) {
    if (metadataSet.has(chromaId) && !rankedIds.includes(chromaId)) {
      rankedIds.push(chromaId);
    }
  }

  return rankedIds;
}

// New O(n) implementation
function intersectSet(metadataIds: number[], chromaIds: number[]): number[] {
  const metadataSet = new Set(metadataIds);
  const rankedIds: number[] = [];
  const seenIds = new Set<number>();

  for (const chromaId of chromaIds) {
    if (metadataSet.has(chromaId) && !seenIds.has(chromaId)) {
      rankedIds.push(chromaId);
      seenIds.add(chromaId);
    }
  }

  return rankedIds;
}

async function runBenchmark() {
  console.log('⚡ Bolt Benchmark: Array.includes() vs Set.has() for deduplication');
  console.log('='.repeat(60));

  for (const size of SIZES) {
    console.log(`\nTesting size N = ${size} (Array length)`);
    console.log(`Iterations: ${ITERATIONS}`);
    console.log('-'.repeat(60));

    let totalIncludesTime = 0;
    let totalSetTime = 0;

    for (let i = 0; i < ITERATIONS; i++) {
      const { metadataIds, chromaIds } = generateData(size);

      // Test includes
      const startIncludes = performance.now();
      const res1 = intersectIncludes(metadataIds, chromaIds);
      const endIncludes = performance.now();
      totalIncludesTime += (endIncludes - startIncludes);

      // Test Set
      const startSet = performance.now();
      const res2 = intersectSet(metadataIds, chromaIds);
      const endSet = performance.now();
      totalSetTime += (endSet - startSet);

      // Verify correctness on first iteration
      if (i === 0) {
        if (res1.length !== res2.length || !res1.every((val, index) => val === res2[index])) {
          console.error('ERROR: Implementations produced different results!');
          return;
        }
      }
    }

    const avgIncludes = totalIncludesTime / ITERATIONS;
    const avgSet = totalSetTime / ITERATIONS;
    const improvement = ((avgIncludes - avgSet) / avgIncludes) * 100;
    const speedup = avgIncludes / avgSet;

    console.log(`Array.includes() : ${avgIncludes.toFixed(4)} ms`);
    console.log(`Set.has()        : ${avgSet.toFixed(4)} ms`);
    console.log(`Improvement      : ${improvement.toFixed(2)}% faster (${speedup.toFixed(2)}x)`);
  }
}

runBenchmark().catch(console.error);
