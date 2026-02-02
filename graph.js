// Graph class using adjacency list rep
class Graph {
    /**
     * Constructor for Graph
     * @param {boolean} isDirected - true for directed graph, false for undirected (default)
     */
    constructor(isDirected = false) {
        // Adjacency list to store vertices and their neighbors
        this.adjacencyList = new Map();
        this.isDirected = isDirected;
    }

    /**
     * Add a vertex to the graph
     * @param {string|number} vertex - The vertex to add
     */
    addVertex(vertex) {
        // Check if vertex already exists
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
        }
    }

    /**
     * Add an edge between two vertices
     * @param {string|number} vertex1 - First vertex
     * @param {string|number} vertex2 - Second vertex
     */
    addEdge(vertex1, vertex2) {
        // Add vertices if they don't exist
        this.addVertex(vertex1);
        this.addVertex(vertex2);

        // Add connection from vertex1 to vertex2
        const neighbors1 = this.adjacencyList.get(vertex1);
        if (!neighbors1.includes(vertex2)) {
            neighbors1.push(vertex2);
        }

        // If graph is undirected, add reverse connection too
        if (!this.isDirected) {
            const neighbors2 = this.adjacencyList.get(vertex2);
            if (!neighbors2.includes(vertex1)) {
                neighbors2.push(vertex1);
            }
        }
    }

    /**
     * Remove an edge between two vertices
     * @param {string|number} vertex1 - First vertex
     * @param {string|number} vertex2 - Second vertex
     */
    removeEdge(vertex1, vertex2) {
        // Check if vertices exist
        if (this.adjacencyList.has(vertex1)) {
            const neighbors1 = this.adjacencyList.get(vertex1);
            const index1 = neighbors1.indexOf(vertex2);
            if (index1 !== -1) {
                neighbors1.splice(index1, 1);
            }
        }

        // If undirected, remove reverse connection too
        if (!this.isDirected && this.adjacencyList.has(vertex2)) {
            const neighbors2 = this.adjacencyList.get(vertex2);
            const index2 = neighbors2.indexOf(vertex1);
            if (index2 !== -1) {
                neighbors2.splice(index2, 1);
            }
        }
    }

    /**
     * Check if an edge exists between two vertices
     * @param {string|number} vertex1 - First vertex
     * @param {string|number} vertex2 - Second vertex
     * @returns {boolean} True if edge exists
     */
    hasEdge(vertex1, vertex2) {
        // Check if vertex1 exists and has vertex2 as neighbor
        if (this.adjacencyList.has(vertex1)) {
            return this.adjacencyList.get(vertex1).includes(vertex2);
        }
        return false;
    }

    /**
     * Print the graph's adjacency list
     */
    printGraph() {
        console.log("Graph Adjacency List:");
        for (let [vertex, neighbors] of this.adjacencyList) {
            console.log(`${vertex} -> ${neighbors.join(', ')}`);
        }
    }

    /**
     * Depth-First Search traversal
     * @param {string|number} startVertex - Vertex to start traversal from
     * @returns {Array} Array of vertices in DFS order
     */
    dfs(startVertex) {
        // Check if start vertex exists
        if (!this.adjacencyList.has(startVertex)) {
            console.log("Start vertex not found!");
            return [];
        }

        const visited = new Set();
        const result = [];

        // Helper function for recursive DFS
        const dfsHelper = (vertex) => {
            visited.add(vertex);
            result.push(vertex);

            // Get all neighbors
            const neighbors = this.adjacencyList.get(vertex);
            for (let neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    dfsHelper(neighbor);
                }
            }
        };

        dfsHelper(startVertex);
        return result;
    }

    /**
     * Breadth-First Search traversal
     * @param {string|number} startVertex - Vertex to start traversal from
     * @returns {Array} Array of vertices in BFS order
     */
    bfs(startVertex) {
        // Check if start vertex exists
        if (!this.adjacencyList.has(startVertex)) {
            console.log("Start vertex not found!");
            return [];
        }

        const visited = new Set();
        const result = [];
        const queue = [];

        // Start with the initial vertex
        visited.add(startVertex);
        queue.push(startVertex);

        while (queue.length > 0) {
            const currentVertex = queue.shift();
            result.push(currentVertex);

            // Get all neighbors of current vertex
            const neighbors = this.adjacencyList.get(currentVertex);
            for (let neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }

        return result;
    }

    /**
     * Get all vertices in the graph
     * @returns {Array} Array of all vertices
     */
    getVertices() {
        return Array.from(this.adjacencyList.keys());
    }

    /**
     * Get neighbors of a vertex
     * @param {string|number} vertex - The vertex
     * @returns {Array} Array of neighbor vertices
     */
    getNeighbors(vertex) {
        return this.adjacencyList.has(vertex) 
            ? [...this.adjacencyList.get(vertex)] 
            : [];
    }
}

// Test the graph implementation
console.log("=== Testing Undirected Graph ===");
const undirectedGraph = new Graph(false); // false means undirected

// Add vertices and edges
undirectedGraph.addEdge("A", "B");
undirectedGraph.addEdge("A", "C");
undirectedGraph.addEdge("B", "D");
undirectedGraph.addEdge("C", "E");
undirectedGraph.addEdge("D", "E");

// Print the graph
undirectedGraph.printGraph();

// Test DFS and BFS from vertex A
console.log("\nDFS starting from A:", undirectedGraph.dfs("A"));
console.log("BFS starting from A:", undirectedGraph.bfs("A"));

// Test edge operations
console.log("\n=== Testing Edge Operations ===");
console.log("Does edge A-B exist?", undirectedGraph.hasEdge("A", "B")); // true
console.log("Does edge B-A exist?", undirectedGraph.hasEdge("B", "A")); // true (undirected)

undirectedGraph.removeEdge("A", "B");
console.log("\nAfter removing edge A-B:");
console.log("Does edge A-B exist?", undirectedGraph.hasEdge("A", "B")); // false
console.log("Does edge B-A exist?", undirectedGraph.hasEdge("B", "A")); // false

// Add the edge back for more testing
undirectedGraph.addEdge("A", "B");

console.log("\n=== Testing Directed Graph ===");
const directedGraph = new Graph(true); // true means directed

directedGraph.addEdge("X", "Y");
directedGraph.addEdge("Y", "Z");
directedGraph.addEdge("Z", "X"); // Creates a cycle

directedGraph.printGraph();

console.log("\nDFS starting from X:", directedGraph.dfs("X"));
console.log("BFS starting from X:", directedGraph.bfs("X"));

// Test with more vertices
console.log("\n=== Testing with 5 vertices ===");
const bigGraph = new Graph(false);

bigGraph.addEdge(1, 2);
bigGraph.addEdge(1, 3);
bigGraph.addEdge(2, 4);
bigGraph.addEdge(3, 5);
bigGraph.addEdge(4, 5);
bigGraph.addEdge(2, 5);

bigGraph.printGraph();

console.log("\nDFS starting from 1:", bigGraph.dfs(1));
console.log("BFS starting from 1:", bigGraph.bfs(1));

// Test error cases
console.log("\n=== Testing Error Cases ===");
console.log("DFS from non-existent vertex:", bigGraph.dfs(99));
console.log("BFS from non-existent vertex:", bigGraph.bfs(99));