const Q = [
    [
      "In the course model, where does the loader place a program\u2019s code and data for execution?\n",
      "In the keyboard buffer\n",
      "In main memory\n",
      "In the arithmetic unit\n",
      "In the program counter",
    ],
    [
      "Which value does the program counter supply during instruction fetch?\n",
      "The instruction address\n",
      "The destination register number\n",
      "The first operand\n",
      "The previous ALU result",
    ],
    [
      "Which CPU component computes the sum of two register values?\n",
      "The instruction memory\n",
      "The control unit\n",
      "The arithmetic and logic unit (ALU)\n",
      "The program counter",
    ],
    [
      "A load goes through fetch, decode, execute, memory access and write-back. How many clock \ncycles does it take in the single-cycle CPU model?\n",
      "Two\n",
      "Five\n",
      "Three\n",
      "One",
    ],
    [
      "What value will the next instruction read from x0 after this RV32I instruction?\naddi x0, x0, 9\n",
      "1\n",
      "18\n",
      "9\n",
      "0",
    ],
    [
      "Which part of this instruction is the immediate operand?\naddi x5, x0, 12\n",
      "addi\n",
      "12\n",
      "x0\n",
      "x5",
    ],
    [
      "How many different bit patterns can a five-bit field hold?\n",
      "31\n",
      "10\n",
      "32\n",
      "5",
    ],
    [
      "Which sequence is a valid octal number?\n",
      "803\n",
      "428\n",
      "19A\n",
      "507",
    ],
    [
      "When converting a decimal integer greater than 1 to binary by repeated division by 2, where \ndoes the first remainder go?\n",
      "In the second position from the right\n",
      "At the rightmost position\n",
      "At the leftmost position\n",
      "After the binary point",
    ],
    [
      "Which hexadecimal number has the same bits as the binary byte 1011 0100?\n",
      "0xD2\n",
      "0xB4\n",
      "0xA4\n",
      "0x4B",
    ],
    [
      "What is the decimal value of the binary fraction 0.101? The first three places after the point \nhave weights 1/2, 1/4 and 1/8.\n",
      "0.625\n",
      "0.500\n",
      "0.750\n",
      "0.125",
    ],
    [
      "The ASCII code for uppercase A is 65 in decimal. Uppercase letters have consecutive codes. \nWhich letter has code 68?\n",
      "The letter D\n",
      "The letter F\n",
      "The letter C\n",
      "The letter E",
    ],
    [
      "What does 1000 0101 mean as an 8-bit sign-and-magnitude number?\n",
      "+5\n",
      "\u2212123\n",
      "\u2212122\n",
      "\u22125",
    ],
    [
      "In 8-bit ones\u2019 complement, +6 is 0000 0110. Which pattern represents \u22126?\n",
      "1000 0110\n",
      "0000 1001\n",
      "1111 1001\n",
      "1111 1010",
    ],
    [
      "The byte 1111 1100 has unsigned value 252. What is its 8-bit two\u2019s complement value?\n",
      "\u22124\n",
      "\u2212124\n",
      "\u22123\n",
      "+4",
    ],
    [
      "What is the range of an 8-bit two\u2019s complement integer?\n",
      "0 to 255\n",
      "\u2212128 to +128\n",
      "\u2212128 to +127\n",
      "\u2212127 to +127",
    ],
    [
      "For every possible byte x, which operation keeps its low four bits and clears its high four bits?\n",
      "x XOR 0x0F\n",
      "x AND 0x0F\n",
      "x OR 0x0F\n",
      "x AND 0xF0",
    ],
    [
      "Which operation flips only the rightmost bit of an 8-bit value x, whatever its original value?\n",
      "x AND 0xFE\n",
      "x OR 0x01\n",
      "x XOR 0xFF\n",
      "x XOR 0x01",
    ],
    [
      "What is the result of shifting the byte 1001 0110 logically right by one bit?\n",
      "1001 0100\n",
      "0010 1100\n",
      "1100 1011\n",
      "0100 1011",
    ],
    [
      "A full adder receives A = 1, B = 0 and carry-in = 1. What are the sum bit and carry-out?\n",
      "Sum 0, carry 1\n",
      "Sum 1, carry 1\n",
      "Sum 1, carry 0\n",
      "Sum 0, carry 0",
    ],
    [
      "A multiplexer selects input 0 when S = 0 and input 1 when S = 1. Input 0 holds 6 and input 1 \nholds 3. What is the output when S = 1?\n",
      "1\n",
      "9\n",
      "3\n",
      "6",
    ],
    [
      "A register currently holds 7. At a rising clock edge, its data input is 2 and its active-high write \nenable is 0. What does it hold just after the edge?\n",
      "0\n",
      "9\n",
      "2\n",
      "7",
    ],
    [
      "Register x5 holds 8 before this instruction. What does x5 hold afterwards?\naddi x5, x5, 3\n",
      "3\n",
      "11\n",
      "8\n",
      "5",
    ],
    [
      "Register x7 holds 0x1008. From which address does this instruction read a word?\nlw x8, -4(x7)\n",
      "0x0FF8\n",
      "0x100C\n",
      "0x1008\n",
      "0x1004",
    ],
    [
      "Register x5 holds 12 and x10 holds 0x2000. Which change does this store make?\nsw x5, 0(x10)\n",
      "x5 receives 0x2000\n",
      "The word at address 12 receives 0x2000\n",
      "The word at 0x2000 receives 12\n",
      "x10 receives 12",
    ],
    [
      "When is this conditional branch taken?\nbeq x5, x6, done\n",
      "When x5 differs from x6\n",
      "When x5 equals x6\n",
      "When x5 is greater than x6\n",
      "When x5 is less than x6",
    ],
    [
      "A loop sums an array by testing i < n before each load. It starts with i = 0 and sum = 0. How \nmany array elements does it load when n = 0?\n",
      "Zero\n",
      "One\n",
      "Two\n",
      "Four",
    ],
    [
      "An array contains consecutive 32-bit words in byte-addressed memory. By how many bytes \nshould its pointer advance to reach the next word?\n",
      "8\n",
      "32\n",
      "1\n",
      "4",
    ],
    [
      "A four-byte instruction at address 0x200 calls a procedure using jal x1, work. Which value is \nsaved in x1?\n",
      "0x200\n",
      "0x204\n",
      "0x1FC\n",
      "0x208",
    ],
    [
      "What does the control unit do when the CPU decodes an instruction?\n",
      "Adds the two operand values\n",
      "Holds both source operands\n",
      "Selects data paths and controls writes\n",
      "Stores the program file",
    ],
    [
      "Why does the teaching CPU use two register read ports for an instruction such as add x6, x5, \nx2?\n",
      "To read both operands in one cycle\n",
      "To write two results together\n",
      "To store two copies of the PC\n",
      "To fetch two instructions together",
    ],
    [
      "An add instruction reads 7 and 5 and has destination x6. Which value should the write-back \npath send to x6?\n",
      "The ALU result, 12\n",
      "The next PC, PC + 4\n",
      "The second input, 5\n",
      "The first input, 7",
    ],
    [
      "A load computes address 0x1000. Memory returns 7, but x5 receives 0x1000. Only the write-\nback select signal is wrong. Which input did the multiplexer select?\n",
      "The decoded byte offset\n",
      "The data memory output\n",
      "The sequential PC value\n",
      "The ALU address result",
    ],
    [
      "Which pair of active-high control signals is correct for a valid sw instruction?\n",
      "RegWrite = 1, MemWrite = 0\n",
      "RegWrite = 0, MemWrite = 0\n",
      "RegWrite = 1, MemWrite = 1\n",
      "RegWrite = 0, MemWrite = 1",
    ],
    [
      "In the five-stage pipeline, which stage reads the source registers for an add instruction?\n",
      "Memory access (MEM)\n",
      "Write-back (WB)\n",
      "Instruction fetch (IF)\n",
      "Instruction decode (ID)",
    ],
    [
      "Which measurement gives the throughput of a running pipeline?\n",
      "Pipeline stages per instruction\n",
      "Instructions completed per second\n",
      "Seconds taken by one instruction\n",
      "Nanoseconds in one clock period",
    ],
    [
      "Each pipeline stage must finish in one cycle. Ignoring register overhead, what sets the shortest \nsafe clock period?\n",
      "The longest stage delay\n",
      "The shortest stage delay\n",
      "The average of all stage delays\n",
      "The sum of all stage delays",
    ],
    [
      "An add writes x5. The next instruction, sub x7, x5, x3, uses that result. What creates the read-\nafter-write dependence?\n",
      "The sub reads x5 written by the add.\n",
      "The sub writes x7 after the add.\n",
      "Both instructions use the same clock.\n",
      "Both instructions have two source registers.",
    ],
    [
      "An add result is ready in EX/MEM before it reaches the register file. How can the next \ninstruction use it in EX immediately?\n",
      "Send the result to instruction memory.\n",
      "Read the old register value again.\n",
      "Forward the result to an ALU input.\n",
      "Fetch the next instruction twice.",
    ],
    [
      "What happens when a bubble moves through the pipeline?\n",
      "It repeats the last valid register write.\n",
      "It executes the next instruction twice.\n",
      "It clears every register in the machine.\n",
      "It occupies a slot without writing a register or memory.",
    ],
    [
      "A read of byte 32 fetches a 16-byte block starting at byte 32. Which other byte arrives in the \nsame block?\n",
      "Byte 48\n",
      "Byte 44\n",
      "Byte 31\n",
      "Byte 52",
    ],
    [
      "Which sequence of memory reads most clearly shows temporal locality?\n",
      "Reading a new, randomly chosen address on each access\n",
      "Reading the same counter again after two other reads\n",
      "Reading the first byte of each new page once\n",
      "Reading eight consecutive words once each",
    ],
    [
      "A loop reads one four-byte integer per iteration in array order. The array starts on a 16-byte \ncache line boundary. Why can one 16-byte line serve several iterations?\n",
      "Several neighboring integers fit in one block.\n",
      "Each integer has the same numerical value.\n",
      "The CPU always reads the same array element.\n",
      "The cache gives each byte its own line.",
    ],
    [
      "How many line positions are available in each set of a direct-mapped cache?\n",
      "Two\n",
      "Eight\n",
      "Four\n",
      "One",
    ],
    [
      "A cache splits an address into tag, index and byte offset. Which part selects the set to search?\n",
      "The index alone\n",
      "The byte offset alone\n",
      "The tag alone\n",
      "The tag and byte offset together",
    ],
    [
      "A page is in RAM, and its page-table entry allows reads only. Which operation is permitted by \nthat entry?\n",
      "Store a word to the page.\n",
      "Load a word from the page.\n",
      "Clear a byte on the page.\n",
      "Increment a counter in the page and save it there.",
    ],
    [
      "What does a translation lookaside buffer (TLB) cache?\n",
      "Recently decoded arithmetic instructions\n",
      "Recent input and output payloads\n",
      "Recently loaded array elements\n",
      "Recent page translations and permissions",
    ],
    [
      "On a CPU that uses physical addresses directly, a memory-mapped STATUS register is at \n0xF000. How can the CPU read it?\n",
      "Issue a load from 0xF000.\n",
      "Issue a store to 0xF000.\n",
      "Put 0xF000 in a register and add one.\n",
      "Jump to the instruction at 0xF000.",
    ],
    [
      "A driver checks at ticks 0, 4, 8 and 12. The device becomes ready at tick 9 and stays ready. \nWhen does the driver first observe READY?\n",
      "Tick 8\n",
      "Tick 4\n",
      "Tick 12\n",
      "Tick 9",
    ],
    [
      "A CPU works on another task while an I/O device finishes. How can the device request CPU \nattention without repeated status checks?\n",
      "Raise an interrupt.\n",
      "Refill a cache line.\n",
      "Repeat the original CPU load.\n",
      "Change the CPU clock rate.",
    ],
    [
      "After the driver sets up a direct memory access (DMA) input transfer, what moves the payload \ninto the RAM buffer?\n",
      "The page-table walker\n",
      "The I/O controller\u2019s transfer engine\n",
      "The CPU\u2019s polling loop\n",
      "The interrupt handler copying every word",
    ],
    [
      "A thread calculates C[i] = A[i] + B[i]. All inputs are ready and the three arrays are separate. \nWhy can different indices run in parallel?\n",
      "All threads must write to the same output location.\n",
      "All elements in the input arrays must be equal.\n",
      "Each index uses its own inputs and output location.\n",
      "Each index must read the previous output first.",
    ],
    [
      "A CPU finishes a job in 12 ms. A GPU version finishes the same job in 4 ms using the same \ntiming boundaries. What is the speedup over the CPU?\n",
      "0.33 times\n",
      "8 times\n",
      "3 times\n",
      "16 times",
    ],
    [
      "In the CUDA example, which statement describes a kernel?\n",
      "A function that runs on GPU threads\n",
      "A buffer that stores the final output\n",
      "A connection that copies data between processors\n",
      "A CPU routine that allocates host arrays",
    ],
    [
      "Two threads run the same kernel. One replaces a negative input with zero and the other keeps a \npositive input. How does this fit the single program, multiple data (SPMD) model?\n",
      "Each thread must read the same input value.\n",
      "The same code can take different paths for different data.\n",
      "Each thread must run a different kernel.\n",
      "The host must choose the branch for every thread.",
    ],
    [
      "What does a CUDA grid contain?\n",
      "All blocks in one kernel launch\n",
      "Only the threads of one warp\n",
      "All kernels in the host program\n",
      "Only the blocks running at the same instant",
    ],
    [
      "A one-dimensional launch uses 4 threads per block. What is the zero-based global index of \nlocal thread 2 in block 3?\n",
      "14\n",
      "5\n",
      "2\n",
      "12",
    ],
    [
      "An array has N elements, where N > 0. Indices start at 0. Extra threads may be launched. \nWhich test accepts exactly the valid indices for any nonnegative thread index i?\n",
      "i <= N\n",
      "i > 0 && i <= N\n",
      "i < N - 1\n",
      "i < N",
    ],
    [
      "The CPU has computed all ten expected integer sums. Which check establishes that the ten \nreturned GPU results agree with the reference?\n",
      "Check only that the output array has ten elements.\n",
      "Compare just the first and last outputs.\n",
      "Compare every output with its corresponding CPU sum.\n",
      "Compare only the totals of the two output arrays.",
    ],
    [
      "A CUDA block has 64 threads. In the class model, each warp has 32 lanes. How many full \nwarps does this block contain?\n",
      "2\n",
      "32\n",
      "4\n",
      "1",
    ],
    [
      "Four lanes hold 10, 20, 30 and 40. They execute an add-one instruction with mask bits 1, 0, 1, 0 \nin that order. A bit of 1 enables a lane. What values remain?\n",
      "11, 0, 31, 0\n",
      "10, 21, 30, 41\n",
      "11, 20, 31, 40\n",
      "11, 21, 31, 41",
    ],
    [
      "Which situation shows branch divergence within one warp?\n",
      "Neighboring lanes load consecutive array elements.\n",
      "Even lanes take one path and odd lanes take another.\n",
      "One entire warp goes left and another goes right.\n",
      "Every lane adds one to a different register value.",
    ],
    [
      "Two blocks each declare a shared array called tile. Thread 3 in each block writes tile[3]. Which \nstorage locations do they update?\n",
      "Two slots, one in each block\u2019s copy of tile\n",
      "One slot in a host array\n",
      "One slot shared across the whole grid\n",
      "Two private registers visible only to thread 3",
    ],
    [
      "Threads in one block each write a different shared-memory slot, then read a neighbor\u2019s slot in \nthat block. Where should all threads execute the block barrier?\n",
      "After all the neighbor reads\n",
      "Only in threads with an odd local index\n",
      "Between the writes and the neighbor reads ",
      "Before any thread writes to shared memory",
    ],
    [
      "A has 2 rows and 3 columns. B has 3 rows and 4 columns. What is the shape of A \u00d7 B?\n",
      "2 \u00d7 4\n",
      "2 \u00d7 3\n",
      "4 \u00d7 2\n",
      "3 \u00d7 3",
    ],
    [
      "In (M \u00d7 K) times (K \u00d7 N), which number gives the number of products in one entry of C?\n",
      "N\n",
      "K\n",
      "M \u00d7 N\n",
      "M",
    ],
    [
      "Which inputs form C[1,0] in C = A \u00d7 B?\n",
      "Row 1 of A and row 0 of B\n",
      "Column 1 of A and row 0 of B\n",
      "Row 1 of A and column 0 of B\n",
      "Row 0 of A and column 1 of B",
    ],
    [
      "A full block covers two rows and two columns, with one thread per output position. How many \nthreads does it have?\n",
      "16\n",
      "4\n",
      "8\n",
      "2",
    ],
    [
      "What is a matrix tile in this kernel?\n",
      "A scalar product\n",
      "A row address in bytes\n",
      "A clock cycle\n",
      "A rectangular part of a matrix",
    ],
    [
      "Which data do the threads of a block share in the tiled kernel?\n",
      "The As and Bs input tiles\n",
      "A single private sum\n",
      "A single local thread ID\n",
      "One common output index",
    ],
    [
      "What must finish before the block starts using a newly loaded shared tile?\n",
      "The next phase\u2019s input loads\n",
      "The copy of C to the host\n",
      "All stores to the final matrix\n",
      "The writes that fill that tile",
    ],
    [
      "C has M rows and N columns. The indices r and c are nonnegative. Which condition allows \nexactly the valid output stores?\n",
      "r < M or c < N\n",
      "r > M and c > N\n",
      "r < M and c < N\n",
      "r \u2264 M and c \u2264 N",
    ],
    [
      "Where should a thread set its sum to zero when several phases contribute to one output?\n",
      "At the start of every phase\n",
      "Before every multiply\n",
      "Just before storing the result\n",
      "Once before the phase loop",
    ],
    [
      "With full 2 \u00d7 2 tiles and no padding, what does sharing reduce compared with the direct kernel? \nCount reads in the code.\n",
      "The required mathematical products\n",
      "The number of rows in A\n",
      "Global input reads\n",
      "The number of output elements",
    ],
    [
      "A sample has four input features. A dense unit uses one weight per feature. How many weights \ndoes it need, excluding bias?\n",
      "1\n",
      "8\n",
      "4\n",
      "2",
    ],
    [
      "ReLU returns max(0, x). What does it return for x = \u22123?\n",
      "\u22123\n",
      "0\n",
      "3\n",
      "1",
    ],
    [
      "Which task most directly uses the repeated arithmetic in a matrix accelerator?\n",
      "Reading keyboard events\n",
      "Decoding a menu command\n",
      "Choosing a file name\n",
      "Computing many dot products",
    ],
    [
      "Which expression describes a multiply-accumulate (MAC) with inputs a, b and old sum s?\n",
      "s + a \u00d7 b\n",
      "(s + a) \u00d7 b\n",
      "s \u00d7 a \u00d7 b\n",
      "s + a + b",
    ],
    [
      "A multiply-accumulate (MAC) starts with 5 and receives 2 and 3. What is the updated sum?\n",
      "15\n",
      "10\n",
      "6\n",
      "11",
    ],
    [
      "Which component stores a running sum between clock edges?\n",
      "An accumulator register\n",
      "An adder without a register\n",
      "A wire\n",
      "A multiplier",
    ],
    [
      "A processing element (PE) is about to start an independent dot product with no bias. What \nshould it do with the previous output after saving it?\n",
      "Add the previous output again.\n",
      "Use it as the first weight.\n",
      "Clear the local sum to zero.\n",
      "Copy it into both operands.",
    ],
    [
      "Which two values go into the adder of a processing element after it multiplies A by B?\n",
      "The old sum and the product\n",
      "The old sum and A alone\n",
      "The product and B alone\n",
      "The two input operands A and B",
    ],
    [
      "In the lecture\u2019s output-stationary array, A enters from the left. Which way does A move?\n",
      "Left\n",
      "Right\n",
      "Up\n",
      "Down",
    ],
    [
      "Four PEs each complete at most one MAC per cycle. What is the peak rate?\n",
      "4 MACs per cycle\n",
      "1 MAC per cycle\n",
      "8 MACs per cycle\n",
      "16 MACs per cycle",
    ],
    [
      "A code changes from three bits to four bits. How does the number of possible bit patterns \nchange?\n",
      "It stays the same.\n",
      "It doubles.\n",
      "It halves.\n",
      "It increases by one.",
    ],
    [
      "How much space does one FP16 value occupy if one byte has eight bits?\n",
      "4 bytes\n",
      "2 bytes\n",
      "16 bytes\n",
      "1 byte",
    ],
    [
      "In a uniform quantizer, what sets the distance between two adjacent decoded values?\n",
      "The batch size\n",
      "The channel count\n",
      "The array address\n",
      "The scale",
    ],
    [
      "The decoder uses value = s \u00d7 (q \u2212 z) with s > 0. Which code represents real zero?\n",
      "q = z + 1\n",
      "q = z + 2\n",
      "q = z\n",
      "q = z \u2212 1",
    ],
    [
      "What does a quantizer do to real inputs?\n",
      "Increases the number of input samples\n",
      "Calculates the label for every image\n",
      "Maps them to a limited set of levels\n",
      "Sorts them by their memory addresses",
    ],
    [
      "A link sustains 50 MB per millisecond. How long does a 100 MB transfer take at this rate?\n",
      "100 ms\n",
      "0.5 ms\n",
      "50 ms\n",
      "2 ms",
    ],
    [
      "How many four-bit weight codes fit exactly in one eight-bit byte without extra metadata?\n",
      "8\n",
      "4\n",
      "2\n",
      "1",
    ],
    [
      "The loop computes sum += x[k] \u00d7 w[k] for four pairs. Which weight multiplies x[2]?\n",
      "w[0]\n",
      "w[2]\n",
      "w[3]\n",
      "w[1]",
    ],
    [
      "A loop adds one product per pass for k = 0, 1, 2, 3 in order. Just before k = 2, which products \nhas it added?\n",
      "All four products\n",
      "The products for k = 1 and 2\n",
      "The products for k = 0 and 1\n",
      "Only the product for k = 2",
    ],
    [
      "A debugger displays byte 0xFE. What is its value as an eight-bit two\u2019s complement integer?\n",
      "\u22121\n",
      "\u22122\n",
      "126\n",
      "254",
    ],
    [
      "A register holds the address of the next input word. Which RV32 instruction reads that word \ninto t0 if the address is in a0?\n",
      "sw t0, 0(a0)\n",
      "add t0, a0, x0\n",
      "addi t0, a0, 0\n",
      "lw t0, 0(a0)",
    ],
    [
      "The RV32IM loop executes mul t2, t0, t1 with t0 = 3 and t1 = 2. Which register receives the \nproduct 6?\n",
      "t1\n",
      "a3\n",
      "t2\n",
      "t0",
    ],
    [
      "In byte-addressed memory, which instruction advances a0 by one four-byte word?\n",
      "addi a0, a0, -4\n",
      "addi a0, a0, 0\n",
      "addi a0, a0, 1\n",
      "addi a0, a0, 4",
    ],
    [
      "The remaining count a2 is 1. The loop subtracts 1 from a2 and executes bne a2, x0, loop. What \nhappens?\n",
      "The branch clears the sum.\n",
      "The branch falls through.\n",
      "The branch reloads the count.\n",
      "The branch returns to loop.",
    ],
    [
      "An empty five-stage pipeline finishes its first instruction in cycle 5 and then one per cycle. \nWith no stalls, when does the fourth instruction finish?\n",
      "Cycle 5\n",
      "Cycle 4\n",
      "Cycle 8\n",
      "Cycle 20",
    ],
    [
      "At least two GPU threads process different images using the same read-only weights. For any \nvalid image index i, which location should the corresponding thread write?\n",
      "score[0] for every thread\n",
      "score[i]\n",
      "score[1] for every thread\n",
      "w[0] for every thread",
    ],
    [
      "You save a program and later run it. Where is the file kept, and where does the loader place its \ninstructions in the course model?",
    ],
    [
      "What does the program counter (PC) hold? Give one example of a value a program can keep \nin a general-purpose register.",
    ],
    [
      "The figure shows the five phases of a load. How can a single-cycle CPU complete all five \nbetween two clock edges? What must be true of the clock period?\nInstruction phases in the single-cycle model (Lecture 1, p. 27)",
    ],
    [
      "In the written number 10, what value does the digit 1 contribute in binary and in decimal? \nWhy does its value change?",
    ],
    [
      "Why does one hexadecimal digit match exactly four binary bits? When grouping a binary \nwhole number into sets of four from the right, how do you fill an incomplete group?",
    ],
    [
      "ASCII assigns the letter F the code 70. One program displays F and another displays 70 from \nthe same byte. Explain both displays.",
    ],
    [
      "An 8-bit pattern starts with 1. What is the weight of this bit in unsigned binary and in two\u2019s \ncomplement?",
    ],
    [
      "Starting with a positive 8-bit integer from 1 to 127, how do you form its negative in ones\u2019 \ncomplement and in two\u2019s complement?",
    ],
    [
      "You want to keep the low four bits of a byte and clear the high four bits. Which bitwise \noperation and mask should you use? Explain why they work.",
    ],
    [
      "In addi x5, x6, 7, where does each input value come from? Which register receives the result?",
    ],
    [
      "An array contains 4-byte words in byte-addressed memory. When moving to the next element, \nhow do the element index and the byte address change?",
    ],
    [
      "An RV32I instruction beq x5, x6, done executes. What decides whether the branch is taken, \nand where does execution continue in each case?",
    ],
    [
      "What does the datapath do, and what does the control logic do? Use an add instruction as your \nexample.",
    ],
    [
      "For sw x5, 8(x6), which register supplies the data to store? Why should the register-file write \nenable be off?",
    ],
    [
      "An ideal five-stage pipeline takes one cycle per stage. How many cycles does one instruction \ntake from fetch through write-back? Why can one instruction finish every cycle once the pipeline is \nfull?",
    ],
    [
      "An add produces x5 and the next instruction needs x5 as an ALU input. What might go wrong \nif the second instruction uses the old register value? How can forwarding help?",
    ],
    [
      "On each iteration, a loop reads a counter from the same memory address and loads the next \nelement of a contiguous array. Which access shows temporal locality, and which shows spatial \nlocality? Explain why.",
    ],
    [
      "A direct-mapped cache selects a line using the index bits. Which two checks must pass before \nthe cache can report a hit?",
    ],
    [
      "A page is in RAM and its page table allows a read. The translation lookaside buffer (TLB) \nmisses. Where can the processor find the mapping? Does this read need a page transfer from disk?",
    ],
    [
      "How does a driver discover that a device has finished when it uses polling? How does it \ndiscover completion when it uses interrupts?",
    ],
    [
      "In vector addition, each thread computes C[i] = A[i] + B[i]. The inputs are read-only and C is \na separate array. Why can different indices run in parallel?",
    ],
    [
      "A one-dimensional CUDA grid has several one-dimensional blocks of equal size. Each thread \nwrites output[threadIdx.x]. Why can two threads write the same element? How should each thread \ncompute its global index?",
    ],
    [
      "A CUDA launch creates 12 threads for 10 elements, using indices from 0 to 11. Which threads \nmust skip the array accesses? What test should guard those accesses?",
    ],
    [
      "Why compute a CPU reference for a GPU vector addition? Why compare every returned \nelement even if the first one is correct?",
    ],
    [
      "A full warp has lanes 0\u201331. Each lane takes the left path if lane % 2 == 0 and the right path \notherwise. Neither path exits early. Which lanes take the left path? Which lanes execute the \ncommon instruction after the paths rejoin?",
    ],
    [
      "Every thread in a block writes a distinct shared-memory entry and then reads a neighbor\u2019s \nentry. What can go wrong if a thread reads too soon? Where should the block put a barrier?",
    ],
    [
      "Can a 2 \u00d7 3 matrix multiply a 4 \u00d7 2 matrix in that order? Explain using the two inner \ndimensions.",
    ],
    [
      "To compute C[0,0] in A \u00d7 B, a student just adds the entries of row 0 of A. What operation is \nmissing? Which part of B should the student use?",
    ],
    [
      "When the block moves to the next phase, what changes about its inputs? What stays the same \nabout its output task?",
    ],
    [
      "In C = A \u00d7 B, one row of A stores one sample. One column of B stores the weights of one \nunit. What does C[1,0] represent? Which inputs produce it?",
    ],
    [
      "Why can a report list both 5 MACs and 10 arithmetic operations for the same work?",
    ],
    [
      "What do the adder and the accumulator register each do during a valid update?",
    ],
    [
      "Follow the arrows between processing elements (PEs). An A value and a B value leave \nPE[0,0]. Which PE receives each value next?\nLinks in a two-by-two processing array (Lecture 11, p. 20)",
    ],
    [
      "Use the format diagram. Which 16-bit format has more fraction bits? Which has more \nexponent bits? Give the two field widths in each comparison.\nFields in three floating-point formats (Lecture 12, p. 11)",
    ],
    [
      "What does nearest rounding do to a value between integers? What does clipping do to a code \noutside the allowed range?",
    ],
    [
      "Why can changing FP32 weights to INT8 reduce raw weight storage by a factor of four but \nreduce total memory by less?",
    ],
    [
      "A dot product starts at zero and adds one positive product per pass, starting at k = 0. What \nshould the sum contain just before pass three? Why would a reset there be wrong?",
    ],
    [
      "After processing a pair of four-byte words, why does each byte pointer increase by 4 while the \nremaining pair count decreases by only 1?",
    ],
    [
      "A loop runs four times with a branch at the bottom. Why are there four branch instructions in \nthe execution count but only three jumps back?",
    ],
    [
      "Two GPU threads process different images. Both read the same fixed weights. Why is that \nsafe? What must be different about their score writes?",
    ],
    [
      "A room has 46 seats. Each seat needs a different binary code of the same length. What is the \nminimum number of bits per code? How many codes will be unused? With n bits, you have 2\u207f \npatterns.",
    ],
    [
      "Read 10110110 as unsigned binary. List the eight bit weights from left to right. Which \nweights contribute to the sum, and what is the decimal value?",
    ],
    [
      "Convert decimal 53 to an 8-bit unsigned binary number by repeated division by 2. Show the \nremainders.",
    ],
    [
      "Convert the unsigned binary number 1001.011 to decimal. Show the values of the whole part \nand the fractional part.",
    ],
    [
      "An unsigned number is written as 52.4 in base 8. What is its decimal value? Show what each \ndigit contributes.",
    ],
    [
      "Write the unsigned binary number 1101011.11 in both octal and hexadecimal. Show how you \ngroup the bits on each side of the point. Use groups of three bits for octal and four for hex. Pad only \nthe outside ends with zeros.",
    ],
    [
      "Uppercase ASCII letters have consecutive codes, starting with A = 65. Find the decimal and \n7-bit binary codes for C. Add a parity bit on the left so the full byte has an even number of 1 bits.",
    ],
    [
      "For a 6-bit word, give the unsigned range and the two\u2019s complement range. What decimal \nvalue does 100000 represent in each system? Use 2\u2076 = 64 and 2\u2075 = 32.",
    ],
    [
      "Read the same four bits 1101 in three ways. What decimal value do they represent in sign-\nand-magnitude, ones\u2019 complement and two\u2019s complement? For a negative pattern, read the \nmagnitude bits, invert all bits, or invert and add 1, respectively.",
    ],
    [
      "Write decimal \u221226 in 8-bit two\u2019s complement. Show the positive pattern and the inverted \npattern before adding 1.",
    ],
    [
      "A register holds the byte 0xED. Give its eight bits, its unsigned decimal value and its decimal \nvalue in two\u2019s complement.",
    ],
    [
      "A 4-bit adder adds 1110 and 0101. Give the four stored bits and the carry-out. Decode both \ninputs as two\u2019s complement, find their exact decimal sum and explain whether signed overflow \noccurs. The signed range is \u22128 to 7.",
    ],
    [
      "Calculate 3 \u2212 5 using 4-bit two\u2019s complement. Show the bits for \u22125, the binary addition and \nthe signed decimal result.",
    ],
    [
      "Start with the byte 0xB6. Apply bitwise AND with 0x3C, then shift that result logically right \nby 2 bits. Write each result in 8-bit binary and give the final decimal value.",
    ],
    [
      "Start with 00101000. Number bits from the right, starting at 0. First set bit 1, then clear bit 5, \nthen toggle bit 3. Use the result of each step as the next input. Write all three bytes in binary.",
    ],
    [
      "Start each operation with the original unsigned byte 10010011. Shift it left by 1 bit and, \nseparately, shift it logically right by 1 bit. Keep eight bits. Give both binary results and the decimal \nvalue of the stored left-shift result.",
    ],
    [
      "In the diagram, S is the operation select bit. The unsigned inputs are A = 0110 and B = 0101. \nFind the 4-bit output for S = 0 (ADD) and S = 1 (bitwise AND). If the output is 0100, what is S?\nTwo operations feed one multiplexer (Lecture 2b, p. 53)",
    ],
    [
      "The RV32I program below starts at PC = 0x40. Each instruction occupies four bytes. Register \nx0 always reads as zero. Find the final values of x5 and x6 in decimal and the next PC in \nhexadecimal.\naddi x5, x0, 7\naddi x6, x5, -2\nadd  x5, x5, x6",
    ],
    [
      "An array A contains consecutive four-byte integers in byte-addressed memory. A[2] starts at \n0x1040. How many one-element steps take you from A[2] to A[7]? Find the displacement in bytes \nand the starting address of A[7] in hexadecimal.",
    ],
    [
      "A routine contains two setup instructions, three loop instructions including the branch, and \none final instruction. It executes the setup once, the full loop body four times and the final \ninstruction once. Find the static instruction count, the number of instructions executed inside the \nloop and the total dynamic instruction count.",
    ],
    [
      "In a single-cycle CPU, the two longest logic paths take 240 ps and 400 ps. The register launch \ndelay is 40 ps, setup time is 50 ps and timing margin is 10 ps. Which logic delay limits the clock? \nFind the minimum clock period in ps and the maximum frequency in GHz. Add the fixed delays to \nthe limiting logic delay. Frequency in GHz = 1,000 / period in ps.",
    ],
    [
      "A routine executes 120 instructions with an average of 1.5 cycles per instruction (CPI). One \nclock cycle takes 2 ns. How many cycles does the routine take? Give the elapsed time in both ns \nand \u00b5s. Use cycles = instructions \u00d7 CPI and 1 \u00b5s = 1,000 ns.",
    ],
    [
      "Eight useful instructions run on an initially empty five-stage pipeline. Ideally, the first \ninstruction finishes in cycle 5, then one finishes per cycle. The diagram shows only the first three \ninstructions. The actual run adds one stall cycle and a separate two-cycle branch penalty. At 2 ns \nper cycle, find the ideal cycle count, actual cycle count and actual elapsed time.\nFirst three instructions in an ideal run (Lecture 5, p. 9)",
    ],
    [
      "A cache handles 20 reads in sequence. Four reads miss. Each lookup takes 1 cycle, and every \nmiss adds 10 more cycles. Find the miss rate, the average memory access time in cycles per read \nand the total number of cycles. Divide the total cycles by the number of reads to get the average.",
    ],
    [
      "A device becomes ready at 13 \u00b5s and stays ready. In one run the CPU polls at 0, 5, 10, 15 \u00b5s \nand so on. In another run an interrupt handler sees the same event at 14 \u00b5s. Find each detection \ndelay. Which run detects the event sooner, and by how much?",
    ],
    [
      "A GPU kernel must write 37 array elements. A block contains eight threads. Each thread has a \nunique global index i starting at zero and writes one element if i < 37. Find the smallest number of \nblocks, the total number of threads launched and how many threads skip the write.",
    ],
    [
      "In a one-dimensional grid, each block has 8 threads. Block and thread numbers start at zero. A \nthread in block 2 has local ID 3. The kernel computes C[i] = A[i] + B[i] for i < 24. Given A[i] = i \nand B[i] = 2 \u00d7 i, find the block\u2019s first index, the thread\u2019s global index and the value it writes.",
    ],
    [
      "In one 32-lane warp, 20 lanes take path A and 12 take path B. Each path issues one instruction \nwith 32 lane slots. Only the lanes on that path do useful work. Ignore the branch instruction itself. \nFind the useful lane-instructions, the total lane slots offered and the percentage of slots used. Divide \nuseful lane-instructions by the total slots.",
    ],
    [
      "Use the matrices in the figure to find C[0,0]. Write the matching row and column, the four \nproducts and their sum.\nInput matrices A and B and the four output positions (Lecture 10, p. 5)",
    ],
    [
      "A is 3 \u00d7 2 and B is 2 \u00d7 4. Find the shape of C, the number of outputs and the total number of \nscalar multiplications in the direct product.",
    ],
    [
      "Multiply the row (2, 1, 3, 2) by the column (3, 4, 1, 2). Use two pairs per phase. Find each \nphase\u2019s contribution and the final dot product.",
    ],
    [
      "A neuron has input (2, 3), weights (4, 1) and bias \u22122. Find the products, the dot product and \nthe score after adding the bias.",
    ],
    [
      "A MAC starts at 1. Its first pair is (2, 3) and its second pair is (4, 2). Find the first updated \nsum, the second product and the final sum.",
    ],
    [
      "A 3 \u00d7 3 array has one MAC slot per PE per cycle. Find the number of PEs, the MACs in one \nfully busy cycle and the arithmetic operations in that cycle. Count two operations per MAC.",
    ],
    [
      "A four-bit code is extended to eight bits. Find the original number of possible patterns, the \nnew number and the factor of increase. Use 2\u207f patterns for n bits.",
    ],
    [
      "A model stores 2 million weights. Find its raw FP32, FP16 and INT8 sizes in MB. Use 4, 2 \nand 1 byte per weight respectively. One MB is one million bytes. Ignore metadata.",
    ],
    [
      "The figure shows four pairs. Find their four products and the original dot product. What would \nthe result be if the second weight changed from 3 to 0?\nInput features and weights for a dot product (Lecture 13, p. 4)",
    ],
    [
      "The byte 0xFE represents eight bits. Convert it to binary and unsigned decimal, then interpret \nit as two\u2019s complement. For a leading 1, subtract 256 from the unsigned value.",
    ],
    [
      "Use bitwise AND on 10110110 and 11111011. Give the result in binary and hex. Which bit \nwas cleared if the rightmost bit is bit 0?",
    ],
    [
      "At 2 GHz, one cycle takes 0.5 ns. A schedule changes 46 cycles to 42. Find the two elapsed \ntimes and the time saved.",
    ],
    [
      "The PC starts at 0x100. Record x7 and the PC immediately after clock 3. What is the PC after \nclock 4?\nRV32I single-cycle processor, 4 bytes per instruction, x0 = 0\n0x100    addi x5, x0, 10\n0x104    addi x6, x0, 20\n0x108    add  x7, x5, x6\n0x10C    stop: jal x0, stop",
    ],
    [
      "Change only the immediate on line 2 so that line 3 produces 17. Write the revised line 2. \nName both source registers and the destination register of line 3.\nRV32I, x0 = 0\n1    addi x5, x0, 10\n2    addi x6, x0, 20\n3    add  x7, x5, x6",
    ],
    [
      "One value in this lab record is wrong. Identify its column, correct the value and show the two \ngroups of four bits you used to check it.\npython3 number_lab.py bases 37\nDecimal      Binary       Hexadecimal\n37           00100101     0x35",
    ],
    [
      "A student labels this byte dump \u201cHi?\u201d. Decode the three bytes. Give the replacement byte in \nhex that would make the label correct. How many bits does the dump occupy?\nHex bytes      48 69 21\nASCII in hex   'H' = 48    'i' = 69    '!' = 21    '?' = 3F\nEach character occupies one 8-bit byte. There is no terminator.",
    ],
    [
      "Single-step this program. After each instruction, record the register it writes and that register\u2019s \nnew decimal value.\nInitially x5 = 9, x6 = 4, x7 = 0\nsub  x7, x5, x6\naddi x5, x7, -1\nadd  x6, x5, x7",
    ],
    [
      "The loop should visit consecutive 4-byte words. Predict the second load address with the \ncurrent code. Is it word-aligned? Write the corrected addi instruction.\nAt entry, x7 = 0x1000.\nloop: lw   x8, 0(x7)\n      addi x7, x7, 1\n      jal  x0, loop",
    ],
    [
      "Trace this single-cycle program. Record x5 after the load, x6 after the add, and the address \nand value written by the store.\nx10 = 0x1000, x2 = 5\nM[0x1000] = 7, M[0x1004] = 0   (32-bit words)\nlw  x5, 0(x10)\nadd x6, x5, x2\nsw  x6, 4(x10)",
    ],
    [
      "Record the next PC for each run. Which address do you add the branch displacement to? A \ntaken beq uses a PC-relative target.\nPC = 0x0C      beq x6, x11, target\nBranch displacement = +12 bytes. Instruction length = 4 bytes.\nIn both runs x6 = 12.\nRun T    x11 = 12\nRun F    x11 = 9",
    ],
    [
      "Complete the trace of this store. Give the effective address, the new word at that address, and \nthe next PC.\nPC = 0x20, x10 = 0x1008, x6 = 12, M[0x1004] = 3\nsw x6, -4(x10)\nInstruction length = 4 bytes",
    ],
    [
      "The pipeline forwards both results needed by I2. Give the two input values of the sub \ninstruction in the order x6, x5. What value does it write to x7?\nAt entry, x1 = 3 and x2 = 5.\nI0    add x5, x1, x2\nI1    add x6, x5, x2\nI2    sub x7, x6, x5",
    ],
    [
      "Trace the three reads in order. Mark each as a hit or a miss. Which block does the third read \nevict?\nInitially empty direct-mapped cache, 4 sets, one 4-byte line per set\nBlock number = byte address divided by 4, rounded down\nSet number = block number modulo 4\nByte addresses in decimal    4, 4, 20",
    ],
    [
      "List the STATUS-read ticks through the first READY result. Calculate the detection delay in \nticks and count the STATUS reads.\nThe device completes at tick 11.\nThe driver polls STATUS at tick 0 and every 3 ticks after that.\nThe first poll at or after completion sees READY and stops polling.",
    ],
    [
      "For block 2, which index does local thread 1 write? What value does it store? Give the index \nand action for local thread 2.\nN = 10, 4 threads per block. IDs start at zero.\nA[i] = i and B[i] = 10 for every valid i.\ni = block_id * 4 + thread_id\nif i < N: C[i] = A[i] + B[i]\nelse: skip",
    ],
    [
      "Give the largest valid index in this run. Replace the faulty condition. What does the thread \nwith i = 9 do after the repair?\nN = 9, 4 threads per block. IDs start at 0.\ni = block_id * 4 + thread_id\nif i <= N: C[i] = A[i] + B[i]\nTrace    All nine valid results match the CPU reference.\n         Illegal access at i = 9 (block 2, thread 1).",
    ],
    [
      "Complete the tail-warp log. Give the valid global indices, active lane IDs and active count.\nThe first lane starts at i = 64. Lane t uses i = 64 + t.\nThe warp has lanes 0 to 31. Only i < 70 is valid.",
    ],
    [
      "Run the faulty pseudocode on paper. What value is stored? Move one line to fix it and give the \ncorrected value.\nfor contribution in [7, 10]\n    sum = 0\n    sum = sum + contribution\nstore(sum)",
    ],
    [
      "Give the multiplier and adder outputs before the edge. What value does the sum register hold \njust after the edge?\nOld sum = 7. A = 3. B = 2. The pair is valid.\nSample the two combinational outputs before the rising edge.",
    ],
    [
      "Run this short Python expression on paper. List the four products and the two values printed, \nin order.\nx = [1, 2, 3, 4]\nq = [1, 3, 2, 1]\nacc = sum(a*b for a, b in zip(x, q))\nprint(acc, acc / 10)",
    ],
    [
      "Single-step the instructions below. Give the word loaded into t0, the product in t2 and the new \nsum in a3.\nRV32IM. a0 = 0x108. The word at 0x108 is 3. t1 = 2, a3 = 7.\nlw  t0, 0(a0)\nmul t2, t0, t1\nadd a3, a3, t2",
    ],
    [
      "The figure lists the 32 global indices of one warp. With the guard below, list the indices that \nwrite a score, count the skipped lanes and identify the first index that must not write.\nThere are 100 scores indexed from 0 to 99.\nOnly threads with i < 100 may write score[i].\nThe last warp in the launch (Lecture 13, p. 37)",
    ],
    [
      "A block has 48 threads. The first warp contains 32 threads. How many threads from this block \noccupy the second warp?\n",
      "8\n",
      "16\n",
      "32\n",
      "48",
    ],
    [
      "In tiled matrix multiplication with tile width 2, phase 0 uses k = 0 and 1. Which two positions \ndoes phase 1 use if K = 4?\n",
      "1 and 2\n",
      "3 and 4\n",
      "2 and 3\n",
      "0 and 1",
    ],
    [
      "A cell keeps one weight and reuses it for different samples. Which dataflow is this?\n",
      "Input-stationary\n",
      "A direct CPU loop with no PE array\n",
      "Output-stationary\n",
      "Weight-stationary",
    ],
    [
      "A group of 100 INT8 weights shares one four-byte scale. How many bytes does the group use \nincluding this scale?\n",
      "404\n",
      "104\n",
      "400\n",
      "100",
    ],
    [
      "The processor predicts fall-through. Each taken branch costs two cycles. Which event adds that \npenalty?\n",
      "An addition produces zero.\n",
      "A branch falls through as predicted.\n",
      "A load hits in the data cache.\n",
      "A branch goes back to the loop.",
    ],
    [
      "A camera chooses the higher score. Pear leads apple by 0.02, then only the pear score is \nrounded. Give a downward change that would make apple win. What should you compare to \nconfirm the new label?",
    ],
    [
      "Use value = s \u00d7 (q \u2212 z) with scale 0.25 and zero point 3. Decode q = 3, q = 5 and q = 1.",
    ],
    [
      "Write the byte address and sector ID for lanes 7 and 8. Do they read the same sector?\nA lane reads one four-byte word at byte address 4 \u00d7 lane.\nSector ID = floor(byte address / 32).",
    ],
    [
      "Fill the three missing sums in the trace. Add each product to the previous sum.\nPE[0,1] holds 1 after cycle 2.\nCycle          3       4       5\nPair           2 \u00d7 3   3 \u00d7 2   4 \u00d7 1\nSum after      ?       ?       ?",
    ],
    [
      "Complete the two missing columns in the figure. For each edge, give D before the edge and Q \njust after it.\nQ starts at 5. A select bit of 0 chooses A and 1 chooses B.\nAt a rising edge, enable 1 writes D. Enable 0 keeps Q.\nThree rising edges and the data path to Q (Lecture 13, p. 57)",
    ],
  ],
  mock = [
    1, 7, 10, 13, 18, 22, 30, 35, 40, 46, 52, 200, 64, 201, 77, 202, 88, 203,
    95, 204, 105, 110, 119, 132, 205, 142, 152, 153, 163, 168, 206, 184, 207,
    208, 209,
  ];
