import fs from 'node:fs'
import path from 'node:path'
import { textToPdfBuffer } from './knowflow/backend/src/utils/material-converter.js'

async function main() {
  const targetDirs = [
    'C:/Users/Admin/Desktop/sample_pdfs',
    'C:/Users/Admin/Desktop/knowledge/sample_papers'
  ]

  for (const dir of targetDirs) {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  }

  const papers = [
    {
      fileName: 'BCS401_Algorithms_Divide_and_Conquer.pdf',
      title: 'BCS401: Analysis and Design of Algorithms - Module 1',
      content: `# CHAPTER 1: FOUNDATIONS OF ALGORITHM ANALYSIS
Algorithm analysis evaluates resource consumption in terms of time and space complexity. The asymptotic notation system provides formal bounds on growth rates.

Big-O notation establishes an asymptotic upper bound: f(n) = O(g(n)) if there exist positive constants c and n0 such that 0 <= f(n) <= c*g(n) for all n >= n0.
Omega notation defines the asymptotic lower bound, and Theta notation bounds the function from both above and below.

## DIVIDE AND CONQUER DESIGN PARADIGM
Divide and conquer breaks a problem into smaller subproblems of the same type, solves them recursively, and combines their solutions.
General recurrence equation: T(n) = a*T(n/b) + f(n), where a >= 1 is the number of subproblems, b > 1 is the division factor, and f(n) is the cost of dividing and combining.

# CHAPTER 2: SORTING AND SELECTION ALGORITHMS
Merge Sort divides an array of size n into two halves of size n/2, recursively sorts both halves, and merges the sorted sublists in O(n) linear time.
Overall time complexity of Merge Sort is Theta(n log n) in best, average, and worst cases.

Quick Sort selects a pivot element and partitions the array such that all elements smaller than the pivot precede all elements greater than the pivot.
Average case complexity is O(n log n), while worst-case is O(n^2) when the pivot choice is maximally unbalanced.`
    },
    {
      fileName: 'BCS402_Operating_Systems_Scheduling_and_Deadlocks.pdf',
      title: 'BCS402: Principles of Operating Systems - Module 2',
      content: `# CHAPTER 1: PROCESS MANAGEMENT AND CPU SCHEDULING
A process is a program in execution, consisting of program code, program counter, registers, and memory stack.
The operating system transitions processes between New, Ready, Running, Waiting, and Terminated states.

## CPU SCHEDULING CRITERIA AND ALGORITHMS
Scheduling algorithms optimize CPU utilization, throughput, turnaround time, waiting time, and response time.
First-Come, First-Served (FCFS) suffers from the convoy effect when short processes wait behind long CPU bursts.
Shortest-Job-First (SJF) is provably optimal for minimizing average waiting time but requires prediction of next CPU burst lengths.
Round Robin (RR) allocates a fixed time quantum q, ensuring fair preemptive sharing of processor time across all ready processes.

# CHAPTER 2: DEADLOCKS AND SYNCHRONIZATION
Deadlock is a state where a set of processes are permanently blocked because each process holds a resource and waits for another resource held by another process.
Four Coffman conditions must hold simultaneously for a deadlock to occur: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.

## DEADLOCK PREVENTION AND BANKER'S ALGORITHM
Banker's Algorithm is a deadlock avoidance method developed by Edsger Dijkstra.
It tests for safety by simulating the allocation of predetermined maximum possible amounts of all resources before deciding whether to grant an allocation request.`
    },
    {
      fileName: 'BCS403_Database_Management_Systems_Normalization.pdf',
      title: 'BCS403: Database Management Systems - Module 3',
      content: `# CHAPTER 1: RELATIONAL DATABASE MODEL AND SQL
The relational model represents data as collections of two-dimensional relations (tables) composed of attributes (columns) and tuples (rows).
Integrity constraints enforce entity integrity (primary keys cannot be null) and referential integrity (foreign keys must match valid primary keys).

## FUNCTIONAL DEPENDENCIES
A functional dependency X -> Y specifies that the value of attribute set X uniquely determines the value of attribute set Y.
Armstrong's Axioms provide sound and complete inference rules: Reflexivity, Augmentation, and Transitivity.

# CHAPTER 2: DATABASE NORMALIZATION
Normalization minimizes data redundancy, prevents insertion, update, and deletion anomalies, and improves referential consistency.
First Normal Form (1NF): Requires that all attribute domains contain only atomic, indivisible values.
Second Normal Form (2NF): Meets 1NF and eliminates partial functional dependencies on candidate keys.
Third Normal Form (3NF): Meets 2NF and eliminates transitive functional dependencies (no non-prime attribute depends on another non-prime attribute).
Boyce-Codd Normal Form (BCNF): Requires that for every non-trivial functional dependency X -> Y, X must be a superkey.`
    },
    {
      fileName: 'Attention_Is_All_You_Need_Transformer_Architecture.pdf',
      title: 'Research Paper: Attention Is All You Need - Transformer Neural Architecture',
      content: `# CHAPTER 1: ATTENTION MECHANISMS IN DEEP LEARNING
Dominant sequence transduction models historically relied on recurrent neural networks (RNNs) and convolutional networks with gating mechanisms.
Recurrent models generate hidden state sequences sequentially, inherently precluding parallelization across training examples.

## SCALED DOT-PRODUCT ATTENTION
The Transformer model eschews recurrence entirely, relying exclusively on an attention mechanism to model dependencies between input and output representations.
Attention maps queries Q and key-value pairs (K, V) to an output:
Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V
The scaling factor 1/sqrt(d_k) counters small gradients caused by large dot product magnitudes pushing softmax into regions with extremely small derivatives.

# CHAPTER 2: MULTI-HEAD ATTENTION AND POSITIONAL ENCODINGS
Multi-Head Attention projects queries, keys, and values h times with learned parameter projections, allowing the model to jointly attend to information from different representation subspaces at different positions.
Since the model contains no recurrence and no convolution, positional encodings using sinusoidal functions are injected into input embeddings to provide spatial token ordering.`
    },
    {
      fileName: 'Introduction_to_Quantum_Computing_and_Qubits.pdf',
      title: 'Modern Physics: Foundations of Quantum Information and Computing',
      content: `# CHAPTER 1: QUANTUM BITS AND SUPERPOSITION
Classical computing relies on bits that exist deterministically in state 0 or 1.
A quantum bit (qubit) is a two-level quantum system represented as a linear combination of basis states: |psi> = alpha|0> + beta|1>, where alpha and beta are complex probability amplitudes satisfying |alpha|^2 + |beta|^2 = 1.

## BLOCH SPHERE REPRESENTATION
The state of a single qubit can be visualized on the unit sphere (Bloch Sphere) with polar coordinates theta and phi.
Measurement collapses the superposition state into basis state |0> with probability |alpha|^2 or state |1> with probability |beta|^2.

# CHAPTER 2: QUANTUM GATES AND ENTANGLEMENT
Quantum logic gates are unitary operators represented by complex matrices satisfying U^dagger * U = I.
The Hadamard Gate (H) transforms basis states into equal superposition states: H|0> = (|0> + |1>)/sqrt(2).
The Pauli-X gate acts as a quantum bit-flip, while the Pauli-Z gate acts as a phase-flip.

## QUANTUM ENTANGLEMENT AND BELL STATES
Entanglement is a phenomenon where the quantum state of multiple particles cannot be described independently:
Bell State |Phi+> = (|00> + |11>)/sqrt(2)
Measuring one qubit instantaneously determines the state of the entangled counterpart regardless of spatial separation.`
    },
    {
      fileName: 'Computer_Networks_TCP_IP_Protocol_Suite.pdf',
      title: 'Computer Networks: Architecture and the TCP/IP Protocol Suite',
      content: `# CHAPTER 1: NETWORK LAYERING AND DATA LINK CONTROL
Computer networks organize communication functions into modular layered architectures.
The OSI 7-layer reference model defines Physical, Data Link, Network, Transport, Session, Presentation, and Application layers.
The TCP/IP model condenses these into Link, Internet, Transport, and Application layers.

## PACKET SWITCHING AND ROUTING
Packet switching segments data into discrete packets routed independently across interconnected nodes.
Dijkstra's Link-State algorithm computes the shortest path tree from a source router to all destination nodes with time complexity O(V^2) or O(E + V log V).
Bellman-Ford Distance Vector algorithm computes paths iteratively by exchanging distance vectors with immediate neighbors.

# CHAPTER 2: TRANSPORT LAYER RELIABILITY AND CONGESTION CONTROL
Transmission Control Protocol (TCP) provides connection-oriented, reliable, in-order byte-stream delivery.
The Three-Way Handshake establishes a TCP session: SYN -> SYN-ACK -> ACK.
Congestion control regulates transmission rates using Slow Start, Congestion Avoidance, Fast Retransmit, and Fast Recovery algorithms to prevent packet collapse.`
    },
    {
      fileName: 'Compiler_Design_and_Lexical_Analysis.pdf',
      title: 'Computer Science: Principles of Compiler Design and Translation',
      content: `# CHAPTER 1: COMPILER PHASES AND ARCHITECTURE
A compiler translates high-level source code into target machine code through sequential analysis and synthesis phases.
The front end includes Lexical Analysis, Syntax Analysis, and Semantic Analysis.
The intermediate representation (IR) bridges the front end to machine-independent optimizations and code generation.

## LEXICAL ANALYSIS AND FINITE AUTOMATA
The Lexical Analyzer (Scanner) reads source characters and groups them into meaningful tokens while stripping whitespace and comments.
Tokens are specified using Regular Expressions and recognized using Deterministic Finite Automata (DFA) or Non-deterministic Finite Automata (NFA).
Thompson's construction converts regular expressions into equivalent NFAs, and Subset Construction converts NFAs to minimal DFAs.

# CHAPTER 2: SYNTAX ANALYSIS AND PARSING
The Syntax Analyzer (Parser) verifies that token sequences conform to the structural rules of a Context-Free Grammar (CFG).
Top-Down Parsing constructs parse trees from the root downward (e.g. LL(1) recursive descent parsers using First and Follow sets).
Bottom-Up Parsing shifts tokens onto a stack and reduces them to grammar variables (e.g. LR, SLR, and LALR parsers using shift-reduce tables).`
    },
    {
      fileName: 'Engineering_Thermodynamics_Entropy_and_Cycles.pdf',
      title: 'Mechanical Engineering: Thermodynamics, Entropy and Heat Cycles',
      content: `# CHAPTER 1: FIRST AND SECOND LAWS OF THERMODYNAMICS
Thermodynamics governs heat, work, energy transformations, and the equilibrium states of matter.
The First Law enforces conservation of energy: dU = delta_Q - delta_W for closed systems.
Enthalpy H = U + pV describes the total energy content of flowing fluid streams.

## THE SECOND LAW AND CARNOT EFFICIENCY
The Second Law defines the natural direction of physical processes and limits heat-to-work conversion efficiency.
No heat engine operating between thermal reservoirs at temperatures T_H and T_C can exceed the Carnot efficiency:
eta_Carnot = 1 - (T_C / T_H)

# CHAPTER 2: ENTROPY AND POWER GENERATION CYCLES
Entropy S is a state function quantifying microscopic disorder and the loss of available energy:
dS >= delta_Q / T
In an isolated system, total entropy increases monotonically for all spontaneous irreversible processes.

## THE RANKINE CYCLE
The Rankine cycle models idealized steam turbine power generation systems.
It consists of isentropic pumping, constant-pressure boiler heating, isentropic turbine expansion, and constant-pressure condensation.`
    },
    {
      fileName: 'Cryptography_and_Network_Security_RSA_AES.pdf',
      title: 'Information Security: Cryptographic Protocols, RSA and AES',
      content: `# CHAPTER 1: CLASSICAL AND SYMMETRIC CRYPTOGRAPHY
Cryptography protects data confidentiality, integrity, authentication, and non-repudiation.
Symmetric cryptosystems utilize a shared secret key for both encryption and decryption.

## ADVANCED ENCRYPTION STANDARD (AES)
AES is a symmetric block cipher operating on 128-bit blocks with key lengths of 128, 192, or 256 bits.
It utilizes a Substitution-Permutation Network with repeated transformation rounds:
1. SubBytes: Non-linear byte substitution using an S-box.
2. ShiftRows: Cyclical permutation of array rows.
3. MixColumns: Linear diffusion mixing across columns.
4. AddRoundKey: XOR combination with round key schedules.

# CHAPTER 2: PUBLIC-KEY CRYPTOGRAPHY AND RSA
Asymmetric cryptography uses mathematical trapdoor one-way functions with distinct public and private key pairs.
The RSA cryptosystem relies on the computational hardness of factoring large prime products:
1. Choose distinct primes p and q; compute n = p*q and totient phi(n) = (p-1)*(q-1).
2. Choose integer e coprime to phi(n).
3. Compute private exponent d such that e*d = 1 (mod phi(n)).
Encryption computes ciphertext c = m^e (mod n), and decryption computes m = c^d (mod n).`
    },
    {
      fileName: 'Data_Structures_Balanced_Trees_AVL_and_RedBlack.pdf',
      title: 'Data Structures & Algorithms: Balanced Binary Search Trees',
      content: `# CHAPTER 1: BINARY SEARCH TREES AND TREE ROTATIONS
A Binary Search Tree (BST) maintains the invariant that for every node x, all keys in the left subtree are less than x.key, and all keys in the right subtree are greater than x.key.
Unbalanced BSTs can degenerate into linear chains with O(n) worst-case search, insertion, and deletion complexity.

## TREE ROTATIONS
Rotations restore height balance in O(1) constant time while preserving in-order traversal keys:
Left-Rotation elevates the right child into the parent position.
Right-Rotation elevates the left child into the parent position.

# CHAPTER 2: AVL TREES AND RED-BLACK TREES
An AVL tree is a self-balancing binary search tree where the balance factor of any node (height(left) - height(right)) is strictly in {-1, 0, 1}.
Violations are repaired using Single Left (LL), Single Right (RR), Left-Right (LR), or Right-Left (RL) rotations, guaranteeing O(log n) operation bounds.

## RED-BLACK TREE INVARIANTS
A Red-Black tree colors nodes red or black and enforces five structural rules:
1. Every node is either red or black.
2. The root is always black.
3. Every leaf (NIL) is black.
4. If a node is red, both its children must be black.
5. For each node, all simple paths to descendant leaves contain the same number of black nodes (black-height).`
    }
  ]

  for (const paper of papers) {
    const pdfBuffer = await textToPdfBuffer(paper.title, paper.content)
    for (const dir of targetDirs) {
      fs.writeFileSync(path.join(dir, paper.fileName), pdfBuffer)
    }
    console.log('✓ Generated:', paper.fileName, 'Size:', pdfBuffer.length, 'bytes')
  }

  console.log('Successfully generated all 10 sample academic and research PDFs in Desktop/sample_pdfs and sample_papers!')
}

main().catch(console.error)
