// Complete book content for all 30 pages
const bookContent = [
    // Page 1: Cover Page
    {
        type: 'cover',
        content: `
            <div class="cover-page">
                <div class="cover-logo">
                    <svg width="120" height="120" viewBox="0 0 200 200" fill="none">
                        <circle cx="70" cy="80" r="45" stroke="rgba(255,255,255,0.8)" stroke-width="3" fill="rgba(255,255,255,0.1)"/>
                        <circle cx="130" cy="80" r="45" stroke="rgba(255,255,255,0.8)" stroke-width="3" fill="rgba(255,255,255,0.1)"/>
                        <text x="100" y="160" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-size="24" font-weight="bold">{ A, B }</text>
                        <text x="55" y="65" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="14">A</text>
                        <text x="145" y="65" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="14">B</text>
                        <text x="100" y="85" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="12">A ∩ B</text>
                    </svg>
                </div>
                <h1 class="cover-title">SETS</h1>
                <p class="cover-subtitle">Understanding the Foundation of Discrete Mathematics</p>
                <p class="cover-author">Interactive Digital Textbook</p>
            </div>
        `
    },

    // Page 2: Table of Contents
    {
        type: 'toc',
        content: `
            <div class="toc-page">
                <h2 class="toc-title">Table of Contents</h2>
                <div class="toc-list">
                    <div class="toc-item" data-page="3">
                        <span class="toc-item-title">1. Introduction to Sets</span>
                        <span class="toc-item-page">3</span>
                    </div>
                    <div class="toc-item" data-page="5">
                        <span class="toc-item-title">2. What is a Set?</span>
                        <span class="toc-item-page">5</span>
                    </div>
                    <div class="toc-item" data-page="7">
                        <span class="toc-item-title">3. Types of Sets</span>
                        <span class="toc-item-page">7</span>
                    </div>
                    <div class="toc-item" data-page="11">
                        <span class="toc-item-title">4. Representation of Sets</span>
                        <span class="toc-item-page">11</span>
                    </div>
                    <div class="toc-item" data-page="14">
                        <span class="toc-item-title">5. Operations on Sets</span>
                        <span class="toc-item-page">14</span>
                    </div>
                    <div class="toc-item" data-page="20">
                        <span class="toc-item-title">6. Equal vs Equivalent Sets</span>
                        <span class="toc-item-page">20</span>
                    </div>
                    <div class="toc-item" data-page="23">
                        <span class="toc-item-title">7. Subsets & Power Sets</span>
                        <span class="toc-item-page">23</span>
                    </div>
                    <div class="toc-item" data-page="26">
                        <span class="toc-item-title">8. Cardinality of Sets</span>
                        <span class="toc-item-page">26</span>
                    </div>
                    <div class="toc-item" data-page="29">
                        <span class="toc-item-title">9. Summary & Review</span>
                        <span class="toc-item-page">29</span>
                    </div>
                    <div class="toc-item" data-page="30">
                        <span class="toc-item-title">10. References & Credits</span>
                        <span class="toc-item-page">30</span>
                    </div>
                </div>
            </div>
        `
    },

    // Page 3: Introduction to Sets
    {
        type: 'content',
        title: 'Introduction to Sets',
        pageNumber: 3,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🎯 Welcome to Set Theory</h3>
                <div class="section-content">
                    <p>Set theory is one of the most fundamental areas of mathematics, forming the foundation for virtually all mathematical concepts. From counting numbers to advanced calculus, sets provide the basic framework that mathematicians use to organize and understand mathematical objects.</p>
                    
                    <div class="definition-box">
                        <div class="definition-title">Why Study Sets?</div>
                        <div class="definition-text">
                            Sets help us organize, classify, and work with collections of objects in a systematic way. They provide the language and tools necessary for discrete mathematics, computer science, and advanced mathematical reasoning.
                        </div>
                    </div>

                    <p>In this interactive book, you'll discover how sets work, explore their properties, and learn to perform operations that are essential in mathematics and computer science. Let's begin this exciting journey!</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📚 What You'll Learn</h3>
                <div class="section-content">
                    <ul style="list-style: none; padding: 0;">
                        <li style="padding: 8px 0; border-left: 3px solid var(--primary-blue); padding-left: 16px; margin-bottom: 8px;">
                            <strong>Basic Concepts:</strong> Understanding what sets are and their notation
                        </li>
                        <li style="padding: 8px 0; border-left: 3px solid var(--accent-green); padding-left: 16px; margin-bottom: 8px;">
                            <strong>Set Operations:</strong> Union, intersection, complement, and difference
                        </li>
                        <li style="padding: 8px 0; border-left: 3px solid var(--secondary-purple); padding-left: 16px; margin-bottom: 8px;">
                            <strong>Advanced Topics:</strong> Subsets, power sets, and cardinality
                        </li>
                        <li style="padding: 8px 0; border-left: 3px solid var(--accent-orange); padding-left: 16px;">
                            <strong>Real Applications:</strong> How sets are used in computer science and mathematics
                        </li>
                    </ul>
                </div>
            </div>
        `
    },

    // Page 4: Historical Context
    {
        type: 'content',
        title: 'Historical Context',
        pageNumber: 4,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🏛️ History of Set Theory</h3>
                <div class="section-content">
                    <p>Set theory was founded by German mathematician <span class="highlight" data-tooltip="Georg Cantor (1845-1918)">Georg Cantor</span> in the late 19th century. His revolutionary work laid the foundation for modern mathematics and changed how we think about infinity and mathematical structures.</p>

                    <div class="definition-box">
                        <div class="definition-title">Cantor's Original Definition</div>
                        <div class="definition-text">
                            "A set is a gathering together into a whole of definite, distinct objects of our perception or thought, which are called elements of the set."
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🎨 Visual Timeline</h3>
                <div class="section-content">
                    <svg width="100%" height="200" viewBox="0 0 600 200" class="fade-in">
                        <line x1="50" y1="100" x2="550" y2="100" stroke="var(--primary-blue)" stroke-width="3"/>
                        <circle cx="150" cy="100" r="8" fill="var(--accent-green)"/>
                        <circle cx="300" cy="100" r="8" fill="var(--accent-orange)"/>
                        <circle cx="450" cy="100" r="8" fill="var(--secondary-purple)"/>
                        
                        <text x="150" y="80" text-anchor="middle" font-size="12" font-weight="bold">1874</text>
                        <text x="150" y="130" text-anchor="middle" font-size="10">Cantor's First Paper</text>
                        
                        <text x="300" y="80" text-anchor="middle" font-size="12" font-weight="bold">1908</text>
                        <text x="300" y="130" text-anchor="middle" font-size="10">Zermelo's Axioms</text>
                        
                        <text x="450" y="80" text-anchor="middle" font-size="12" font-weight="bold">Today</text>
                        <text x="450" y="130" text-anchor="middle" font-size="10">Modern Applications</text>
                    </svg>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🔬 Modern Applications</h3>
                <div class="section-content">
                    <p>Today, set theory is everywhere in mathematics and computer science:</p>
                    <ul style="margin-left: 20px; color: var(--neutral-700);">
                        <li><strong>Database Theory:</strong> Organizing and querying data</li>
                        <li><strong>Programming:</strong> Data structures and algorithms</li>
                        <li><strong>Logic:</strong> Boolean algebra and logical reasoning</li>
                        <li><strong>Statistics:</strong> Probability and sample spaces</li>
                    </ul>
                </div>
            </div>
        `
    },

    // Page 5: What is a Set?
    {
        type: 'content',
        title: 'What is a Set?',
        pageNumber: 5,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🔍 Definition of a Set</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Set</div>
                        <div class="definition-text">
                            A <span class="highlight">set</span> is a well-defined collection of distinct objects, called <span class="highlight">elements</span> or <span class="highlight">members</span> of the set.
                        </div>
                    </div>

                    <p>The key properties of a set are:</p>
                    <ul style="margin-left: 20px; color: var(--neutral-700);">
                        <li><strong>Well-defined:</strong> It must be clear whether an object belongs to the set or not</li>
                        <li><strong>Distinct:</strong> No element appears more than once in a set</li>
                        <li><strong>Unordered:</strong> The order of elements doesn't matter</li>
                    </ul>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">📝 Set Notation</h3>
                <div class="section-content">
                    <p>Sets are typically denoted using:</p>
                    <ul style="margin-left: 20px; margin-bottom: 20px;">
                        <li><strong>Capital letters:</strong> A, B, C, X, Y, Z</li>
                        <li><strong>Curly braces:</strong> { } to enclose elements</li>
                        <li><strong>Commas:</strong> to separate elements</li>
                    </ul>

                    <div class="example-box">
                        <div class="example-title">Example 1: Basic Set Notation</div>
                        <div class="math-notation">A = {1, 2, 3, 4, 5}</div>
                        <p style="margin-top: 8px;">This set A contains the elements 1, 2, 3, 4, and 5.</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 2: Set of Letters</div>
                        <div class="math-notation">B = {a, e, i, o, u}</div>
                        <p style="margin-top: 8px;">This set B contains the vowels in the English alphabet.</p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 6: Membership and Basic Symbols
    {
        type: 'content',
        title: 'Membership and Basic Symbols',
        pageNumber: 6,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">∈ Membership Symbols</h3>
                <div class="section-content">
                    <p>We use special symbols to indicate whether an element belongs to a set:</p>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0;">
                        <div class="definition-box">
                            <div class="definition-title">∈ (Element of)</div>
                            <div class="definition-text">
                                The symbol ∈ means "is an element of" or "belongs to"
                            </div>
                        </div>
                        
                        <div class="definition-box">
                            <div class="definition-title">∉ (Not element of)</div>
                            <div class="definition-text">
                                The symbol ∉ means "is not an element of" or "does not belong to"
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📋 Examples of Membership</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Given Set</div>
                        <div class="math-notation">A = {2, 4, 6, 8, 10}</div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 20px 0;">
                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-radius: 8px; border-left: 4px solid var(--accent-green);">
                            <div class="math-notation" style="background: none; padding: 4px 0;">4 ∈ A</div>
                            <p style="font-size: 0.9rem; color: var(--neutral-600);">4 is an element of A</p>
                        </div>
                        
                        <div style="padding: 16px; background: rgba(239, 68, 68, 0.1); border-radius: 8px; border-left: 4px solid var(--error);">
                            <div class="math-notation" style="background: none; padding: 4px 0;">3 ∉ A</div>
                            <p style="font-size: 0.9rem; color: var(--neutral-600);">3 is not an element of A</p>
                        </div>
                        
                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-radius: 8px; border-left: 4px solid var(--accent-green);">
                            <div class="math-notation" style="background: none; padding: 4px 0;">8 ∈ A</div>
                            <p style="font-size: 0.9rem; color: var(--neutral-600);">8 is an element of A</p>
                        </div>
                        
                        <div style="padding: 16px; background: rgba(239, 68, 68, 0.1); border-radius: 8px; border-left: 4px solid var(--error);">
                            <div class="math-notation" style="background: none; padding: 4px 0;">1 ∉ A</div>
                            <p style="font-size: 0.9rem; color: var(--neutral-600);">1 is not an element of A</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">💡 Interactive Exercise</h3>
                <div class="section-content">
                    <p>Click on the elements to see if they belong to the set:</p>
                    <div class="math-notation">S = {red, blue, green, yellow}</div>
                    
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 20px;">
                        <button class="clickable" onclick="checkMembership(this, 'red', true)" style="padding: 12px; background: #fee2e2; border: 2px solid transparent; border-radius: 8px; cursor: pointer;">red</button>
                        <button class="clickable" onclick="checkMembership(this, 'purple', false)" style="padding: 12px; background: #fee2e2; border: 2px solid transparent; border-radius: 8px; cursor: pointer;">purple</button>
                        <button class="clickable" onclick="checkMembership(this, 'blue', true)" style="padding: 12px; background: #fee2e2; border: 2px solid transparent; border-radius: 8px; cursor: pointer;">blue</button>
                        <button class="clickable" onclick="checkMembership(this, 'orange', false)" style="padding: 12px; background: #fee2e2; border: 2px solid transparent; border-radius: 8px; cursor: pointer;">orange</button>
                    </div>
                </div>
            </div>
        `
    },

    // Page 7: Types of Sets - Empty and Universal
    {
        type: 'content',
        title: 'Types of Sets - Empty and Universal',
        pageNumber: 7,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">∅ Empty Set (Null Set)</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Empty Set</div>
                        <div class="definition-text">
                            The <span class="highlight">empty set</span> or <span class="highlight">null set</span> is a set that contains no elements. It is denoted by ∅ or { }.
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Examples of Empty Sets</div>
                        <div class="math-notation">A = {x | x is a real number and x² = -1}</div>
                        <div class="math-notation">B = {months with 32 days}</div>
                        <p style="margin-top: 8px;">Both sets A and B are empty because no real number squared equals -1, and no month has 32 days.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🌌 Universal Set</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Universal Set</div>
                        <div class="definition-text">
                            The <span class="highlight">universal set</span> (denoted by U) is the set that contains all elements under consideration for a particular discussion or problem.
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example: Different Universal Sets</div>
                        <div class="math-notation">U₁ = {all natural numbers} = {1, 2, 3, 4, ...}</div>
                        <div class="math-notation">U₂ = {all letters in English alphabet}</div>
                        <div class="math-notation">U₃ = {all students in a class}</div>
                        <p style="margin-top: 8px;">The universal set depends on the context of the problem we're solving.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">📊 Visual Representation</h3>
                <div class="section-content">
                    <div class="venn-diagram">
                        <svg width="100%" height="100%" viewBox="0 0 360 260">
                            <!-- Universal Set -->
                            <rect x="20" y="20" width="320" height="220" fill="none" stroke="var(--primary-blue)" stroke-width="3" rx="10"/>
                            <text x="340" y="40" text-anchor="end" class="venn-text" font-size="16" font-weight="bold">U</text>
                            
                            <!-- Empty Set -->
                            <circle cx="180" cy="130" r="40" fill="rgba(239, 68, 68, 0.2)" stroke="var(--error)" stroke-width="2" stroke-dasharray="5,5"/>
                            <text x="180" y="135" text-anchor="middle" class="venn-text" font-size="18">∅</text>
                            
                            <!-- Labels -->
                            <text x="180" y="200" text-anchor="middle" class="venn-text" font-size="12">Empty Set (inside Universal Set)</text>
                        </svg>
                    </div>
                    <p style="text-align: center; color: var(--neutral-600); margin-top: 12px;">
                        The empty set is a subset of every set, including the universal set.
                    </p>
                </div>
            </div>
        `
    },

    // Page 8: Types of Sets - Finite and Infinite
    {
        type: 'content',
        title: 'Types of Sets - Finite and Infinite',
        pageNumber: 8,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🔢 Finite Sets</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Finite Set</div>
                        <div class="definition-text">
                            A <span class="highlight">finite set</span> is a set that contains a limited number of elements. We can count all its elements and reach an end.
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Examples of Finite Sets</div>
                        <div class="math-notation">A = {1, 2, 3, 4, 5} → |A| = 5</div>
                        <div class="math-notation">B = {red, blue, green} → |B| = 3</div>
                        <div class="math-notation">C = {x | x is a day of the week} → |C| = 7</div>
                        <p style="margin-top: 8px;">The symbol |A| represents the number of elements in set A (cardinality).</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">♾️ Infinite Sets</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Infinite Set</div>
                        <div class="definition-text">
                            An <span class="highlight">infinite set</span> is a set that contains unlimited number of elements. We cannot count all its elements.
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Examples of Infinite Sets</div>
                        <div class="math-notation">ℕ = {1, 2, 3, 4, ...} (Natural numbers)</div>
                        <div class="math-notation">ℤ = {..., -2, -1, 0, 1, 2, ...} (Integers)</div>
                        <div class="math-notation">ℝ = All real numbers</div>
                        <p style="margin-top: 8px;">The three dots "..." indicate that the pattern continues infinitely.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">⚖️ Comparison Chart</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(34, 197, 94, 0.1), rgba(16, 185, 129, 0.05)); border-radius: 12px; border: 2px solid rgba(34, 197, 94, 0.2);">
                            <h4 style="color: var(--accent-green); font-weight: 600; margin-bottom: 12px; text-align: center;">Finite Sets</h4>
                            <ul style="list-style: none; padding: 0;">
                                <li style="padding: 4px 0;">✓ Countable elements</li>
                                <li style="padding: 4px 0;">✓ Has specific size</li>
                                <li style="padding: 4px 0;">✓ Can list all elements</li>
                                <li style="padding: 4px 0;">✓ Has cardinality n</li>
                            </ul>
                        </div>

                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.05)); border-radius: 12px; border: 2px solid rgba(139, 92, 246, 0.2);">
                            <h4 style="color: var(--secondary-purple); font-weight: 600; margin-bottom: 12px; text-align: center;">Infinite Sets</h4>
                            <ul style="list-style: none; padding: 0;">
                                <li style="padding: 4px 0;">∞ Uncountable elements</li>
                                <li style="padding: 4px 0;">∞ Unlimited size</li>
                                <li style="padding: 4px 0;">∞ Cannot list all</li>
                                <li style="padding: 4px 0;">∞ Has infinite cardinality</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // Page 9: Types of Sets - Singleton and Equal
    {
        type: 'content',
        title: 'Types of Sets - Singleton and Equal',
        pageNumber: 9,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">1️⃣ Singleton Set</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Singleton Set</div>
                        <div class="definition-text">
                            A <span class="highlight">singleton set</span> or <span class="highlight">unit set</span> is a set that contains exactly one element.
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Examples of Singleton Sets</div>
                        <div class="math-notation">A = {5}</div>
                        <div class="math-notation">B = {apple}</div>
                        <div class="math-notation">C = {x | x² = 4 and x > 0} = {2}</div>
                        <p style="margin-top: 8px;">Each of these sets contains exactly one element, making them singleton sets.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">⚖️ Equal Sets</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Equal Sets</div>
                        <div class="definition-text">
                            Two sets A and B are <span class="highlight">equal</span> (written as A = B) if they contain exactly the same elements.
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Examples of Equal Sets</div>
                        <div class="math-notation">A = {1, 2, 3} and B = {3, 2, 1}</div>
                        <div class="math-notation">Therefore: A = B</div>
                        <p style="margin-top: 8px;">Order doesn't matter in sets, so these are equal.</p>
                        
                        <div class="math-notation" style="margin-top: 16px;">C = {a, b, c} and D = {c, a, b, a}</div>
                        <div class="math-notation">Therefore: C = D</div>
                        <p style="margin-top: 8px;">Repeated elements don't count, so D = {c, a, b} = C.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🎯 Visual Examples</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0;">
                        <div class="venn-diagram" style="height: 200px;">
                            <svg width="100%" height="100%" viewBox="0 0 200 150">
                                <circle cx="100" cy="75" r="50" fill="rgba(249, 115, 22, 0.3)" stroke="var(--accent-orange)" stroke-width="2"/>
                                <text x="100" y="80" text-anchor="middle" class="venn-text" font-size="16">5</text>
                                <text x="100" y="140" text-anchor="middle" class="venn-text" font-size="12">Singleton Set: {5}</text>
                            </svg>
                        </div>

                        <div class="venn-diagram" style="height: 200px;">
                            <svg width="100%" height="100%" viewBox="0 0 200 150">
                                <circle cx="70" cy="75" r="45" fill="rgba(59, 130, 246, 0.3)" stroke="var(--primary-blue)" stroke-width="2"/>
                                <circle cx="130" cy="75" r="45" fill="rgba(34, 197, 94, 0.3)" stroke="var(--accent-green)" stroke-width="2"/>
                                <text x="100" y="75" text-anchor="middle" class="venn-text" font-size="12">1,2,3</text>
                                <text x="40" y="45" text-anchor="middle" class="venn-text" font-size="14" font-weight="bold">A</text>
                                <text x="160" y="45" text-anchor="middle" class="venn-text" font-size="14" font-weight="bold">B</text>
                                <text x="100" y="140" text-anchor="middle" class="venn-text" font-size="12">Equal Sets: A = B</text>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // Page 10: Types of Sets - Disjoint Sets
    {
        type: 'content',
        title: 'Types of Sets - Disjoint Sets',
        pageNumber: 10,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🚫 Disjoint Sets</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Disjoint Sets</div>
                        <div class="definition-text">
                            Two sets A and B are <span class="highlight">disjoint</span> or <span class="highlight">mutually exclusive</span> if they have no elements in common. That is, A ∩ B = ∅.
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Examples of Disjoint Sets</div>
                        <div class="math-notation">A = {1, 2, 3} and B = {4, 5, 6}</div>
                        <div class="math-notation">A ∩ B = ∅ (empty set)</div>
                        <p style="margin-top: 8px;">Sets A and B are disjoint because they share no common elements.</p>
                        
                        <div class="math-notation" style="margin-top: 16px;">C = {cat, dog, bird} and D = {apple, banana, orange}</div>
                        <div class="math-notation">C ∩ D = ∅</div>
                        <p style="margin-top: 8px;">Animals and fruits are disjoint sets.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🔗 Non-Disjoint Sets</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Non-Disjoint Sets</div>
                        <div class="definition-text">
                            Two sets are <span class="highlight">non-disjoint</span> or <span class="highlight">intersecting</span> if they have at least one element in common. That is, A ∩ B ≠ ∅.
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Examples of Non-Disjoint Sets</div>
                        <div class="math-notation">E = {1, 2, 3, 4} and F = {3, 4, 5, 6}</div>
                        <div class="math-notation">E ∩ F = {3, 4}</div>
                        <p style="margin-top: 8px;">Sets E and F are non-disjoint because they share elements 3 and 4.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">📊 Visual Comparison</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div class="venn-diagram">
                            <svg width="100%" height="180" viewBox="0 0 200 180">
                                <circle cx="60" cy="90" r="35" fill="rgba(59, 130, 246, 0.3)" stroke="var(--primary-blue)" stroke-width="2"/>
                                <circle cx="140" cy="90" r="35" fill="rgba(239, 68, 68, 0.3)" stroke="var(--error)" stroke-width="2"/>
                                <text x="60" y="95" text-anchor="middle" class="venn-text">A</text>
                                <text x="140" y="95" text-anchor="middle" class="venn-text">B</text>
                                <text x="100" y="160" text-anchor="middle" class="venn-text" font-size="12" font-weight="bold">Disjoint Sets</text>
                                <text x="100" y="175" text-anchor="middle" class="venn-text" font-size="10">A ∩ B = ∅</text>
                            </svg>
                        </div>

                        <div class="venn-diagram">
                            <svg width="100%" height="180" viewBox="0 0 200 180">
                                <circle cx="80" cy="90" r="35" fill="rgba(59, 130, 246, 0.3)" stroke="var(--primary-blue)" stroke-width="2"/>
                                <circle cx="120" cy="90" r="35" fill="rgba(239, 68, 68, 0.3)" stroke="var(--error)" stroke-width="2"/>
                                <text x="60" y="95" text-anchor="middle" class="venn-text">A</text>
                                <text x="140" y="95" text-anchor="middle" class="venn-text">B</text>
                                <text x="100" y="95" text-anchor="middle" class="venn-text" font-size="10">A ∩ B</text>
                                <text x="100" y="160" text-anchor="middle" class="venn-text" font-size="12" font-weight="bold">Non-Disjoint Sets</text>
                                <text x="100" y="175" text-anchor="middle" class="venn-text" font-size="10">A ∩ B ≠ ∅</text>
                            </svg>
                        </div>
                    </div>

                    <div style="margin-top: 20px; padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                        <p style="text-align: center; font-weight: 500; color: var(--neutral-700);">
                            💡 <strong>Key Insight:</strong> Disjoint sets have no overlap, while non-disjoint sets share at least one common element.
                        </p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 11: Representation of Sets - Roster Method
    {
        type: 'content',
        title: 'Representation of Sets - Roster Method',
        pageNumber: 11,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">📝 Roster Method (Tabular Form)</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Roster Method</div>
                        <div class="definition-text">
                            The <span class="highlight">roster method</span> or <span class="highlight">tabular form</span> lists all elements of a set explicitly within curly braces, separated by commas.
                        </div>
                    </div>

                    <p>This is the most straightforward way to represent sets when the number of elements is small and manageable.</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">✍️ Basic Examples</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Simple Finite Sets</div>
                        <div class="math-notation">A = {1, 2, 3, 4, 5}</div>
                        <p>Set of first five natural numbers</p>
                        
                        <div class="math-notation">B = {a, e, i, o, u}</div>
                        <p>Set of vowels in English alphabet</p>
                        
                        <div class="math-notation">C = {red, blue, green, yellow}</div>
                        <p>Set of primary and secondary colors</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Sets with Patterns (using ...)</div>
                        <div class="math-notation">D = {1, 2, 3, ..., 100}</div>
                        <p>Natural numbers from 1 to 100</p>
                        
                        <div class="math-notation">E = {2, 4, 6, 8, ...}</div>
                        <p>Set of all positive even numbers</p>
                        
                        <div class="math-notation">F = {..., -3, -2, -1, 0, 1, 2, 3, ...}</div>
                        <p>Set of all integers</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">⚠️ Important Rules</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr; gap: 16px;">
                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-left: 4px solid var(--accent-green); border-radius: 8px;">
                            <h4 style="color: var(--accent-green); margin-bottom: 8px;">✓ Correct Usage</h4>
                            <div class="math-notation">{1, 2, 3} = {3, 2, 1} = {1, 1, 2, 3}</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Order doesn't matter, repetition is ignored</p>
                        </div>

                        <div style="padding: 16px; background: rgba(234, 179, 8, 0.1); border-left: 4px solid var(--warning); border-radius: 8px;">
                            <h4 style="color: var(--warning); margin-bottom: 8px;">⚠️ Be Careful</h4>
                            <div class="math-notation">{1, 3, 5, ...} vs {1, 3, 5, 7, 9}</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">First is infinite, second is finite</p>
                        </div>

                        <div style="padding: 16px; background: rgba(239, 68, 68, 0.1); border-left: 4px solid var(--error); border-radius: 8px;">
                            <h4 style="color: var(--error); margin-bottom: 8px;">✗ Avoid</h4>
                            <div class="math-notation">{large numbers, small numbers}</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Not well-defined - unclear which numbers</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // Page 12: Representation of Sets - Set-Builder Method
    {
        type: 'content',
        title: 'Representation of Sets - Set-Builder Method',
        pageNumber: 12,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🔧 Set-Builder Notation</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Set-Builder Method</div>
                        <div class="definition-text">
                            The <span class="highlight">set-builder notation</span> describes a set by stating the properties that its elements must satisfy. It has the form: {x | condition on x}
                        </div>
                    </div>

                    <p>This method is read as "the set of all x such that condition on x is satisfied."</p>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; margin: 20px 0; text-align: center;">
                        <div style="padding: 12px; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                            <strong style="color: var(--primary-blue);">{</strong>
                            <p style="font-size: 0.8rem; margin: 4px 0;">Opening brace</p>
                        </div>
                        <div style="padding: 12px; background: rgba(34, 197, 94, 0.1); border-radius: 8px;">
                            <strong style="color: var(--accent-green);">x | condition</strong>
                            <p style="font-size: 0.8rem; margin: 4px 0;">"x such that condition"</p>
                        </div>
                        <div style="padding: 12px; background: rgba(139, 92, 246, 0.1); border-radius: 8px;">
                            <strong style="color: var(--secondary-purple);">}</strong>
                            <p style="font-size: 0.8rem; margin: 4px 0;">Closing brace</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📚 Examples and Translations</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Basic Set-Builder Examples</div>
                        
                        <div style="margin-bottom: 16px;">
                            <div class="math-notation">A = {x | x is a natural number and x ≤ 5}</div>
                            <div class="math-notation">A = {1, 2, 3, 4, 5} (Roster form)</div>
                        </div>
                        
                        <div style="margin-bottom: 16px;">
                            <div class="math-notation">B = {x | x is an even number and 0 < x < 10}</div>
                            <div class="math-notation">B = {2, 4, 6, 8} (Roster form)</div>
                        </div>
                        
                        <div>
                            <div class="math-notation">C = {x² | x ∈ ℕ and x ≤ 4}</div>
                            <div class="math-notation">C = {1, 4, 9, 16} (Roster form)</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🎯 Advanced Examples</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Complex Set-Builder Notation</div>
                        
                        <div style="margin-bottom: 16px;">
                            <div class="math-notation">D = {x | x = 2n, n ∈ ℤ}</div>
                            <p style="font-size: 0.9rem; color: var(--neutral-600);">Set of all even integers</p>
                        </div>
                        
                        <div style="margin-bottom: 16px;">
                            <div class="math-notation">E = {(x,y) | x² + y² = 1}</div>
                            <p style="font-size: 0.9rem; color: var(--neutral-600);">Points on the unit circle</p>
                        </div>
                        
                        <div>
                            <div class="math-notation">F = {x ∈ ℝ | x² - 5x + 6 = 0}</div>
                            <div class="math-notation">F = {2, 3} (Roster form)</div>
                        </div>
                    </div>

                    <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px; margin-top: 16px;">
                        <p style="text-align: center; font-weight: 500;">
                            💡 <strong>Tip:</strong> Set-builder notation is especially useful for infinite sets or sets with complex conditions.
                        </p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 13: Representation Comparison
    {
        type: 'content',
        title: 'Representation Methods Comparison',
        pageNumber: 13,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">⚖️ Roster vs Set-Builder</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(34, 197, 94, 0.1), rgba(16, 185, 129, 0.05)); border-radius: 12px; border: 2px solid rgba(34, 197, 94, 0.2);">
                            <h4 style="color: var(--accent-green); font-weight: 600; margin-bottom: 16px; text-align: center;">📝 Roster Method</h4>
                            
                            <div style="margin-bottom: 16px;">
                                <h5 style="color: var(--accent-green); font-size: 0.9rem; margin-bottom: 8px;">✅ Best for:</h5>
                                <ul style="font-size: 0.85rem; margin-left: 16px;">
                                    <li>Small finite sets</li>
                                    <li>Simple collections</li>
                                    <li>Clear enumeration</li>
                                </ul>
                            </div>
                            
                            <div>
                                <h5 style="color: var(--error); font-size: 0.9rem; margin-bottom: 8px;">❌ Limitations:</h5>
                                <ul style="font-size: 0.85rem; margin-left: 16px;">
                                    <li>Large sets are impractical</li>
                                    <li>Infinite sets need "..."</li>
                                    <li>Pattern may be unclear</li>
                                </ul>
                            </div>
                        </div>

                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.05)); border-radius: 12px; border: 2px solid rgba(139, 92, 246, 0.2);">
                            <h4 style="color: var(--secondary-purple); font-weight: 600; margin-bottom: 16px; text-align: center;">🔧 Set-Builder</h4>
                            
                            <div style="margin-bottom: 16px;">
                                <h5 style="color: var(--secondary-purple); font-size: 0.9rem; margin-bottom: 8px;">✅ Best for:</h5>
                                <ul style="font-size: 0.85rem; margin-left: 16px;">
                                    <li>Infinite sets</li>
                                    <li>Complex conditions</li>
                                    <li>Mathematical precision</li>
                                </ul>
                            </div>
                            
                            <div>
                                <h5 style="color: var(--error); font-size: 0.9rem; margin-bottom: 8px;">❌ Limitations:</h5>
                                <ul style="font-size: 0.85rem; margin-left: 16px;">
                                    <li>More complex notation</li>
                                    <li>Requires understanding conditions</li>
                                    <li>Less intuitive for beginners</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🔄 Conversion Examples</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Converting Between Methods</div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center; margin-bottom: 20px;">
                            <div>
                                <strong>Roster:</strong>
                                <div class="math-notation">{2, 4, 6, 8, 10}</div>
                            </div>
                            <div style="font-size: 1.5rem; color: var(--primary-blue);">⟷</div>
                            <div>
                                <strong>Set-Builder:</strong>
                                <div class="math-notation">{2n | n ∈ ℕ, n ≤ 5}</div>
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center; margin-bottom: 20px;">
                            <div>
                                <strong>Roster:</strong>
                                <div class="math-notation">{1, 4, 9, 16, 25}</div>
                            </div>
                            <div style="font-size: 1.5rem; color: var(--primary-blue);">⟷</div>
                            <div>
                                <strong>Set-Builder:</strong>
                                <div class="math-notation">{n² | n ∈ ℕ, n ≤ 5}</div>
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center;">
                            <div>
                                <strong>Set-Builder:</strong>
                                <div class="math-notation">{x | x > 0}</div>
                            </div>
                            <div style="font-size: 1.5rem; color: var(--error);">⚠️</div>
                            <div>
                                <strong>Roster:</strong>
                                <div style="font-size: 0.9rem; color: var(--error);">Cannot be listed completely (infinite)</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🎓 Practice Exercise</h3>
                <div class="section-content">
                    <div style="padding: 20px; background: rgba(59, 130, 246, 0.05); border-radius: 12px; border: 2px solid rgba(59, 130, 246, 0.1);">
                        <p style="font-weight: 500; margin-bottom: 16px;">Convert these set-builder notations to roster form:</p>
                        
                        <div style="display: grid; gap: 12px;">
                            <div class="clickable" onclick="toggleAnswer(this)" style="padding: 12px; background: white; border-radius: 8px; cursor: pointer; border: 1px solid rgba(0,0,0,0.1);">
                                <div class="math-notation" style="margin-bottom: 8px;">{x | x is a prime number and x < 15}</div>
                                <div class="reveal-content" style="color: var(--accent-green); font-weight: 500;">
                                    Answer: {2, 3, 5, 7, 11, 13}
                                </div>
                            </div>
                            
                            <div class="clickable" onclick="toggleAnswer(this)" style="padding: 12px; background: white; border-radius: 8px; cursor: pointer; border: 1px solid rgba(0,0,0,0.1);">
                                <div class="math-notation" style="margin-bottom: 8px;">{x | x = 3n, n ∈ ℕ, n ≤ 4}</div>
                                <div class="reveal-content" style="color: var(--accent-green); font-weight: 500;">
                                    Answer: {3, 6, 9, 12}
                                </div>
                            </div>
                        </div>
                        
                        <p style="font-size: 0.8rem; color: var(--neutral-500); margin-top: 12px;">Click on each problem to see the answer!</p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 14: Operations on Sets - Union
    {
        type: 'content',
        title: 'Operations on Sets - Union',
        pageNumber: 14,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">∪ Union of Sets</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Union (A ∪ B)</div>
                        <div class="definition-text">
                            The <span class="highlight">union</span> of sets A and B, denoted A ∪ B, is the set containing all elements that are in A, or in B, or in both.
                            <div class="math-notation" style="margin-top: 8px;">A ∪ B = {x | x ∈ A or x ∈ B}</div>
                        </div>
                    </div>

                    <p>Think of union as combining all elements from both sets, but counting each element only once (since sets don't allow duplicates).</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📝 Examples of Union</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Example 1: Simple Union</div>
                        <div class="math-notation">A = {1, 2, 3, 4}</div>
                        <div class="math-notation">B = {3, 4, 5, 6}</div>
                        <div class="math-notation">A ∪ B = {1, 2, 3, 4, 5, 6}</div>
                        <p style="margin-top: 8px;">Notice that 3 and 4 appear in both sets but are listed only once in the union.</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 2: Disjoint Sets Union</div>
                        <div class="math-notation">C = {a, b, c}</div>
                        <div class="math-notation">D = {x, y, z}</div>
                        <div class="math-notation">C ∪ D = {a, b, c, x, y, z}</div>
                        <p style="margin-top: 8px;">When sets are disjoint, the union simply combines all elements.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">📊 Venn Diagram</h3>
                <div class="section-content">
                    <div class="venn-diagram">
                        <svg width="100%" height="100%" viewBox="0 0 360 260">
                            <!-- Universal Set -->
                            <rect x="20" y="20" width="320" height="220" fill="none" stroke="var(--neutral-300)" stroke-width="2" rx="10"/>
                            <text x="340" y="40" text-anchor="end" class="venn-text">U</text>
                            
                            <!-- Set A -->
                            <circle cx="140" cy="130" r="60" fill="rgba(59, 130, 246, 0.4)" stroke="var(--primary-blue)" stroke-width="3"/>
                            <text x="110" y="100" text-anchor="middle" class="venn-text" font-size="16" font-weight="bold">A</text>
                            
                            <!-- Set B -->
                            <circle cx="220" cy="130" r="60" fill="rgba(239, 68, 68, 0.4)" stroke="var(--error)" stroke-width="3"/>
                            <text x="250" y="100" text-anchor="middle" class="venn-text" font-size="16" font-weight="bold">B</text>
                            
                            <!-- Labels for regions -->
                            <text x="110" y="135" text-anchor="middle" class="venn-text" font-size="12">1, 2</text>
                            <text x="180" y="135" text-anchor="middle" class="venn-text" font-size="12">3, 4</text>
                            <text x="250" y="135" text-anchor="middle" class="venn-text" font-size="12">5, 6</text>
                            
                            <!-- Union indication -->
                            <text x="180" y="210" text-anchor="middle" class="venn-text" font-size="14" font-weight="bold">A ∪ B = {1, 2, 3, 4, 5, 6}</text>
                        </svg>
                    </div>
                    <p style="text-align: center; color: var(--neutral-600); margin-top: 12px;">
                        The shaded regions (both colors) represent A ∪ B
                    </p>
                </div>
            </div>
        `
    },

    // Page 15: Operations on Sets - Intersection
    {
        type: 'content',
        title: 'Operations on Sets - Intersection',
        pageNumber: 15,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">∩ Intersection of Sets</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Intersection (A ∩ B)</div>
                        <div class="definition-text">
                            The <span class="highlight">intersection</span> of sets A and B, denoted A ∩ B, is the set containing all elements that are in both A and B.
                            <div class="math-notation" style="margin-top: 8px;">A ∩ B = {x | x ∈ A and x ∈ B}</div>
                        </div>
                    </div>

                    <p>Think of intersection as finding the common elements—the overlap between the sets.</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📝 Examples of Intersection</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Example 1: Common Elements</div>
                        <div class="math-notation">A = {1, 2, 3, 4, 5}</div>
                        <div class="math-notation">B = {3, 4, 5, 6, 7}</div>
                        <div class="math-notation">A ∩ B = {3, 4, 5}</div>
                        <p style="margin-top: 8px;">The intersection contains only the elements that appear in both sets.</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 2: Empty Intersection</div>
                        <div class="math-notation">C = {1, 3, 5}</div>
                        <div class="math-notation">D = {2, 4, 6}</div>
                        <div class="math-notation">C ∩ D = ∅</div>
                        <p style="margin-top: 8px;">When sets have no common elements, their intersection is empty (disjoint sets).</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 3: Real-world Application</div>
                        <div class="math-notation">Students in Math = {Alice, Bob, Carol, Dave}</div>
                        <div class="math-notation">Students in Physics = {Bob, Carol, Eve, Frank}</div>
                        <div class="math-notation">Both subjects = {Bob, Carol}</div>
                        <p style="margin-top: 8px;">Students taking both Math and Physics.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">📊 Venn Diagram</h3>
                <div class="section-content">
                    <div class="venn-diagram">
                        <svg width="100%" height="100%" viewBox="0 0 360 260">
                            <!-- Universal Set -->
                            <rect x="20" y="20" width="320" height="220" fill="none" stroke="var(--neutral-300)" stroke-width="2" rx="10"/>
                            <text x="340" y="40" text-anchor="end" class="venn-text">U</text>
                            
                            <!-- Set A -->
                            <circle cx="140" cy="130" r="60" fill="rgba(59, 130, 246, 0.2)" stroke="var(--primary-blue)" stroke-width="3"/>
                            <text x="100" y="110" text-anchor="middle" class="venn-text" font-size="16" font-weight="bold">A</text>
                            
                            <!-- Set B -->
                            <circle cx="220" cy="130" r="60" fill="rgba(239, 68, 68, 0.2)" stroke="var(--error)" stroke-width="3"/>
                            <text x="260" y="110" text-anchor="middle" class="venn-text" font-size="16" font-weight="bold">B</text>
                            
                            <!-- Intersection (overlapping area) -->
                            <path d="M 140,130 A 60,60 0 0,1 220,130 A 60,60 0 0,1 140,130" fill="rgba(16, 185, 129, 0.6)" stroke="var(--accent-green)" stroke-width="3"/>
                            
                            <!-- Labels for regions -->
                            <text x="110" y="135" text-anchor="middle" class="venn-text" font-size="12">1, 2</text>
                            <text x="180" y="135" text-anchor="middle" class="venn-text" font-size="12" font-weight="bold">3, 4, 5</text>
                            <text x="250" y="135" text-anchor="middle" class="venn-text" font-size="12">6, 7</text>
                            
                            <!-- Intersection label -->
                            <text x="180" y="210" text-anchor="middle" class="venn-text" font-size="14" font-weight="bold">A ∩ B = {3, 4, 5}</text>
                        </svg>
                    </div>
                    <p style="text-align: center; color: var(--neutral-600); margin-top: 12px;">
                        The green shaded region represents A ∩ B (the overlap)
                    </p>
                </div>
            </div>
        `
    },

    // Page 16: Operations on Sets - Difference
    {
        type: 'content',
        title: 'Operations on Sets - Difference',
        pageNumber: 16,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">− Set Difference</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Difference (A − B or A \\ B)</div>
                        <div class="definition-text">
                            The <span class="highlight">difference</span> of sets A and B, denoted A − B or A \\ B, is the set of elements that are in A but not in B.
                            <div class="math-notation" style="margin-top: 8px;">A − B = {x | x ∈ A and x ∉ B}</div>
                        </div>
                    </div>

                    <p><strong>Important:</strong> A − B is NOT the same as B − A. Set difference is not commutative!</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📝 Examples of Set Difference</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Example 1: Basic Difference</div>
                        <div class="math-notation">A = {1, 2, 3, 4, 5}</div>
                        <div class="math-notation">B = {3, 4, 5, 6, 7}</div>
                        <div class="math-notation">A − B = {1, 2}</div>
                        <div class="math-notation">B − A = {6, 7}</div>
                        <p style="margin-top: 8px;">Notice that A − B ≠ B − A</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 2: Complete Difference</div>
                        <div class="math-notation">C = {a, b, c, d}</div>
                        <div class="math-notation">D = {x, y, z}</div>
                        <div class="math-notation">C − D = {a, b, c, d} = C</div>
                        <div class="math-notation">D − C = {x, y, z} = D</div>
                        <p style="margin-top: 8px;">When sets are disjoint, A − B = A and B − A = B</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 3: Empty Difference</div>
                        <div class="math-notation">E = {1, 2, 3}</div>
                        <div class="math-notation">F = {1, 2, 3, 4, 5}</div>
                        <div class="math-notation">E − F = ∅</div>
                        <div class="math-notation">F − E = {4, 5}</div>
                        <p style="margin-top: 8px;">If A ⊆ B, then A − B = ∅</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">📊 Visual Comparison</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div class="venn-diagram" style="height: 200px;">
                            <svg width="100%" height="100%" viewBox="0 0 200 180">
                                <rect x="10" y="10" width="180" height="140" fill="none" stroke="var(--neutral-300)" stroke-width="1" rx="5"/>
                                <circle cx="70" cy="80" r="35" fill="rgba(59, 130, 246, 0.6)" stroke="var(--primary-blue)" stroke-width="2"/>
                                <circle cx="130" cy="80" r="35" fill="rgba(59, 130, 246, 0.1)" stroke="var(--primary-blue)" stroke-width="2" stroke-dasharray="3,3"/>
                                <text x="50" y="60" text-anchor="middle" class="venn-text" font-weight="bold">A</text>
                                <text x="150" y="60" text-anchor="middle" class="venn-text" font-weight="bold">B</text>
                                <text x="100" y="165" text-anchor="middle" class="venn-text" font-size="12" font-weight="bold">A − B</text>
                            </svg>
                        </div>

                        <div class="venn-diagram" style="height: 200px;">
                            <svg width="100%" height="100%" viewBox="0 0 200 180">
                                <rect x="10" y="10" width="180" height="140" fill="none" stroke="var(--neutral-300)" stroke-width="1" rx="5"/>
                                <circle cx="70" cy="80" r="35" fill="rgba(239, 68, 68, 0.1)" stroke="var(--error)" stroke-width="2" stroke-dasharray="3,3"/>
                                <circle cx="130" cy="80" r="35" fill="rgba(239, 68, 68, 0.6)" stroke="var(--error)" stroke-width="2"/>
                                <text x="50" y="60" text-anchor="middle" class="venn-text" font-weight="bold">A</text>
                                <text x="150" y="60" text-anchor="middle" class="venn-text" font-weight="bold">B</text>
                                <text x="100" y="165" text-anchor="middle" class="venn-text" font-size="12" font-weight="bold">B − A</text>
                            </svg>
                        </div>
                    </div>

                    <div style="margin-top: 20px; padding: 16px; background: rgba(249, 115, 22, 0.1); border-radius: 8px; border-left: 4px solid var(--accent-orange);">
                        <p style="text-align: center; font-weight: 500;">
                            🎯 <strong>Key Point:</strong> The solid shaded region shows what remains after removing the other set's elements.
                        </p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 17: Operations on Sets - Complement
    {
        type: 'content',
        title: 'Operations on Sets - Complement',
        pageNumber: 17,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">ᶜ Complement of a Set</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Complement (Aᶜ or A')</div>
                        <div class="definition-text">
                            The <span class="highlight">complement</span> of set A, denoted Aᶜ or A', is the set of all elements in the universal set U that are not in A.
                            <div class="math-notation" style="margin-top: 8px;">Aᶜ = U − A = {x | x ∈ U and x ∉ A}</div>
                        </div>
                    </div>

                    <p><strong>Note:</strong> The complement depends on the universal set U. Different universal sets give different complements!</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📝 Examples of Complement</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Example 1: Basic Complement</div>
                        <div class="math-notation">U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}</div>
                        <div class="math-notation">A = {1, 3, 5, 7, 9}</div>
                        <div class="math-notation">Aᶜ = {2, 4, 6, 8, 10}</div>
                        <p style="margin-top: 8px;">The complement of odd numbers is even numbers (within U).</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 2: Different Universal Set</div>
                        <div class="math-notation">U = {a, b, c, d, e, f, g}</div>
                        <div class="math-notation">B = {a, e, i, o, u} ∩ U = {a, e}</div>
                        <div class="math-notation">Bᶜ = {b, c, d, f, g}</div>
                        <p style="margin-top: 8px;">Complement of vowels in the given universal set.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🔄 Properties of Complement</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 12px;">
                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-left: 4px solid var(--primary-blue); border-radius: 8px;">
                            <div class="math-notation">(Aᶜ)ᶜ = A</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Complement of complement is the original set</p>
                        </div>

                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-left: 4px solid var(--accent-green); border-radius: 8px;">
                            <div class="math-notation">A ∪ Aᶜ = U</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">A set and its complement cover the entire universal set</p>
                        </div>

                        <div style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-left: 4px solid var(--secondary-purple); border-radius: 8px;">
                            <div class="math-notation">A ∩ Aᶜ = ∅</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">A set and its complement are disjoint</p>
                        </div>

                        <div style="padding: 16px; background: rgba(249, 115, 22, 0.1); border-left: 4px solid var(--accent-orange); border-radius: 8px;">
                            <div class="math-notation">Uᶜ = ∅ and ∅ᶜ = U</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Universal set's complement is empty, empty set's complement is universal</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📊 Venn Diagram</h3>
                <div class="section-content">
                    <div class="venn-diagram">
                        <svg width="100%" height="100%" viewBox="0 0 360 260">
                            <!-- Universal Set (shaded) -->
                            <rect x="20" y="20" width="320" height="220" fill="rgba(139, 92, 246, 0.3)" stroke="var(--secondary-purple)" stroke-width="3" rx="10"/>
                            <text x="340" y="40" text-anchor="end" class="venn-text" font-size="18" font-weight="bold">U</text>
                            
                            <!-- Set A (unshaded) -->
                            <circle cx="180" cy="130" r="70" fill="rgba(255, 255, 255, 0.9)" stroke="var(--primary-blue)" stroke-width="3"/>
                            <text x="180" y="135" text-anchor="middle" class="venn-text" font-size="18" font-weight="bold">A</text>
                            
                            <!-- Labels -->
                            <text x="80" y="60" text-anchor="middle" class="venn-text" font-size="14" font-weight="bold">Aᶜ</text>
                            <text x="280" y="60" text-anchor="middle" class="venn-text" font-size="14" font-weight="bold">Aᶜ</text>
                            
                            <text x="180" y="240" text-anchor="middle" class="venn-text" font-size="14" font-weight="bold">The purple shaded region is Aᶜ</text>
                        </svg>
                    </div>
                    <p style="text-align: center; color: var(--neutral-600); margin-top: 12px;">
                        The complement includes everything in U except what's in A
                    </p>
                </div>
            </div>
        `
    },

    // Page 18: De Morgan's Laws
    {
        type: 'content',
        title: 'De Morgan\'s Laws',
        pageNumber: 18,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🧮 De Morgan's Laws</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">De Morgan's Laws</div>
                        <div class="definition-text">
                            These fundamental laws show the relationship between complements and the union/intersection operations:
                            <div class="math-notation" style="margin-top: 12px;">(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ</div>
                            <div class="math-notation">(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ</div>
                        </div>
                    </div>

                    <p>Named after mathematician Augustus De Morgan, these laws are crucial in logic, computer science, and Boolean algebra.</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🔍 Understanding the Laws</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 20px;">
                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(59, 130, 246, 0.1), rgba(34, 197, 94, 0.05)); border-radius: 12px; border: 2px solid rgba(59, 130, 246, 0.2);">
                            <h4 style="color: var(--primary-blue); margin-bottom: 12px;">📏 First Law: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ</h4>
                            <p style="font-size: 0.95rem; line-height: 1.5;">
                                The complement of a union equals the intersection of complements.<br>
                                <em>"What's NOT in either A or B" = "What's NOT in A AND NOT in B"</em>
                            </p>
                        </div>

                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(139, 92, 246, 0.1), rgba(249, 115, 22, 0.05)); border-radius: 12px; border: 2px solid rgba(139, 92, 246, 0.2);">
                            <h4 style="color: var(--secondary-purple); margin-bottom: 12px;">📏 Second Law: (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ</h4>
                            <p style="font-size: 0.95rem; line-height: 1.5;">
                                The complement of an intersection equals the union of complements.<br>
                                <em>"What's NOT in both A and B" = "What's NOT in A OR NOT in B"</em>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">📝 Numerical Example</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Verifying De Morgan's First Law</div>
                        <div class="math-notation">U = {1, 2, 3, 4, 5, 6, 7, 8}</div>
                        <div class="math-notation">A = {1, 2, 3}     B = {3, 4, 5}</div>
                        
                        <div style="margin: 16px 0; padding: 12px; background: rgba(34, 197, 94, 0.1); border-radius: 6px;">
                            <strong>Left side:</strong>
                            <div class="math-notation">A ∪ B = {1, 2, 3, 4, 5}</div>
                            <div class="math-notation">(A ∪ B)ᶜ = {6, 7, 8}</div>
                        </div>
                        
                        <div style="margin: 16px 0; padding: 12px; background: rgba(59, 130, 246, 0.1); border-radius: 6px;">
                            <strong>Right side:</strong>
                            <div class="math-notation">Aᶜ = {4, 5, 6, 7, 8}     Bᶜ = {1, 2, 6, 7, 8}</div>
                            <div class="math-notation">Aᶜ ∩ Bᶜ = {6, 7, 8}</div>
                        </div>
                        
                        <div style="padding: 12px; background: rgba(16, 185, 129, 0.2); border-radius: 6px; text-align: center;">
                            <strong>✓ Both sides equal {6, 7, 8} - Law verified!</strong>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">💻 Applications</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">🔌 Boolean Logic</h5>
                            <p style="font-size: 0.9rem;">Used in circuit design and programming logic</p>
                        </div>
                        
                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--primary-blue); margin-bottom: 8px;">🔍 Database Queries</h5>
                            <p style="font-size: 0.9rem;">Optimizing NOT, AND, and OR operations</p>
                        </div>
                        
                        <div style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--secondary-purple); margin-bottom: 8px;">📊 Probability</h5>
                            <p style="font-size: 0.9rem;">Calculating complement probabilities</p>
                        </div>
                        
                        <div style="padding: 16px; background: rgba(249, 115, 22, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--accent-orange); margin-bottom: 8px;">🧠 AI & Logic</h5>
                            <p style="font-size: 0.9rem;">Logical reasoning and inference</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // Page 19: Set Operations Summary
    {
        type: 'content',
        title: 'Set Operations Summary',
        pageNumber: 19,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">📋 Quick Reference Table</h3>
                <div class="section-content">
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                            <thead>
                                <tr style="background: var(--primary-blue); color: white;">
                                    <th style="padding: 16px; text-align: left; font-weight: 600;">Operation</th>
                                    <th style="padding: 16px; text-align: left; font-weight: 600;">Symbol</th>
                                    <th style="padding: 16px; text-align: left; font-weight: 600;">Definition</th>
                                    <th style="padding: 16px; text-align: left; font-weight: 600;">Example</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 12px; font-weight: 500;">Union</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace;">A ∪ B</td>
                                    <td style="padding: 12px;">All elements in A or B</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace; font-size: 0.9rem;">{1,2} ∪ {2,3} = {1,2,3}</td>
                                </tr>
                                <tr style="background: #f9fafb; border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 12px; font-weight: 500;">Intersection</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace;">A ∩ B</td>
                                    <td style="padding: 12px;">Elements in both A and B</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace; font-size: 0.9rem;">{1,2} ∩ {2,3} = {2}</td>
                                </tr>
                                <tr style="border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 12px; font-weight: 500;">Difference</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace;">A − B</td>
                                    <td style="padding: 12px;">Elements in A but not B</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace; font-size: 0.9rem;">{1,2} − {2,3} = {1}</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 12px; font-weight: 500;">Complement</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace;">Aᶜ</td>
                                    <td style="padding: 12px;">Elements in U but not A</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace; font-size: 0.9rem;">If U={1,2,3}, A={1}: Aᶜ={2,3}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🔧 Properties and Identities</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--primary-blue); margin-bottom: 12px;">Commutative Laws</h5>
                            <div class="math-notation" style="font-size: 0.9rem;">A ∪ B = B ∪ A</div>
                            <div class="math-notation" style="font-size: 0.9rem;">A ∩ B = B ∩ A</div>
                        </div>

                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 12px;">Associative Laws</h5>
                            <div class="math-notation" style="font-size: 0.9rem;">(A ∪ B) ∪ C = A ∪ (B ∪ C)</div>
                            <div class="math-notation" style="font-size: 0.9rem;">(A ∩ B) ∩ C = A ∩ (B ∩ C)</div>
                        </div>

                        <div style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--secondary-purple); margin-bottom: 12px;">Identity Laws</h5>
                            <div class="math-notation" style="font-size: 0.9rem;">A ∪ ∅ = A</div>
                            <div class="math-notation" style="font-size: 0.9rem;">A ∩ U = A</div>
                        </div>

                        <div style="padding: 16px; background: rgba(249, 115, 22, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--accent-orange); margin-bottom: 12px;">Complement Laws</h5>
                            <div class="math-notation" style="font-size: 0.9rem;">A ∪ Aᶜ = U</div>
                            <div class="math-notation" style="font-size: 0.9rem;">A ∩ Aᶜ = ∅</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🧩 Practice Problems</h3>
                <div class="section-content">
                    <div class="quiz-container">
                        <p style="font-weight: 500; margin-bottom: 16px;">Given: U = {1,2,3,4,5,6,7,8}, A = {1,2,3,4}, B = {3,4,5,6}</p>
                        
                        <div style="display: grid; gap: 12px;">
                            <div class="clickable" onclick="toggleAnswer(this)" style="padding: 12px; background: white; border-radius: 8px; cursor: pointer; border: 1px solid rgba(0,0,0,0.1);">
                                <strong>Find A ∪ B:</strong>
                                <div class="reveal-content" style="color: var(--accent-green); font-weight: 500; margin-top: 8px;">
                                    A ∪ B = {1, 2, 3, 4, 5, 6}
                                </div>
                            </div>
                            
                            <div class="clickable" onclick="toggleAnswer(this)" style="padding: 12px; background: white; border-radius: 8px; cursor: pointer; border: 1px solid rgba(0,0,0,0.1);">
                                <strong>Find A ∩ B:</strong>
                                <div class="reveal-content" style="color: var(--accent-green); font-weight: 500; margin-top: 8px;">
                                    A ∩ B = {3, 4}
                                </div>
                            </div>
                            
                            <div class="clickable" onclick="toggleAnswer(this)" style="padding: 12px; background: white; border-radius: 8px; cursor: pointer; border: 1px solid rgba(0,0,0,0.1);">
                                <strong>Find Aᶜ:</strong>
                                <div class="reveal-content" style="color: var(--accent-green); font-weight: 500; margin-top: 8px;">
                                    Aᶜ = {5, 6, 7, 8}
                                </div>
                            </div>
                            
                            <div class="clickable" onclick="toggleAnswer(this)" style="padding: 12px; background: white; border-radius: 8px; cursor: pointer; border: 1px solid rgba(0,0,0,0.1);">
                                <strong>Find A − B:</strong>
                                <div class="reveal-content" style="color: var(--accent-green); font-weight: 500; margin-top: 8px;">
                                    A − B = {1, 2}
                                </div>
                            </div>
                        </div>
                        
                        <p style="font-size: 0.8rem; color: var(--neutral-500); margin-top: 12px; text-align: center;">Click on each problem to reveal the answer!</p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 20: Equal vs Equivalent Sets
    {
        type: 'content',
        title: 'Equal vs Equivalent Sets',
        pageNumber: 20,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">⚖️ Equal Sets vs Equivalent Sets</h3>
                <div class="section-content">
                    <p>Many students confuse <span class="highlight">equal sets</span> and <span class="highlight">equivalent sets</span>. While they sound similar, they have very different meanings in mathematics.</p>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 24px 0;">
                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(59, 130, 246, 0.1), rgba(34, 197, 94, 0.05)); border-radius: 12px; border: 2px solid rgba(59, 130, 246, 0.3);">
                            <div class="definition-box" style="background: rgba(255, 255, 255, 0.8); border-left-color: var(--primary-blue);">
                                <div class="definition-title" style="color: var(--primary-blue);">Equal Sets (A = B)</div>
                                <div class="definition-text">
                                    Two sets are <span class="highlight">equal</span> if they contain exactly the same elements.
                                </div>
                            </div>
                        </div>

                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(139, 92, 246, 0.1), rgba(249, 115, 22, 0.05)); border-radius: 12px; border: 2px solid rgba(139, 92, 246, 0.3);">
                            <div class="definition-box" style="background: rgba(255, 255, 255, 0.8); border-left-color: var(--secondary-purple);">
                                <div class="definition-title" style="color: var(--secondary-purple);">Equivalent Sets (A ~ B)</div>
                                <div class="definition-text">
                                    Two sets are <span class="highlight">equivalent</span> if they have the same number of elements (same cardinality).
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📝 Examples and Comparisons</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Example 1: Equal Sets</div>
                        <div class="math-notation">A = {1, 2, 3}</div>
                        <div class="math-notation">B = {3, 1, 2}</div>
                        <div class="math-notation">C = {1, 2, 3, 2, 1}</div>
                        <p style="margin-top: 8px;"><strong>Result:</strong> A = B = C (all equal)</p>
                        <p style="color: var(--neutral-600); font-size: 0.9rem;">Order and repetition don't matter for equality</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 2: Equivalent but Not Equal Sets</div>
                        <div class="math-notation">D = {a, b, c}</div>
                        <div class="math-notation">E = {1, 2, 3}</div>
                        <div class="math-notation">F = {red, blue, green}</div>
                        <p style="margin-top: 8px;"><strong>Result:</strong> D ~ E ~ F (all equivalent, none equal)</p>
                        <p style="color: var(--neutral-600); font-size: 0.9rem;">All have 3 elements but different elements</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 3: Neither Equal nor Equivalent</div>
                        <div class="math-notation">G = {1, 2}</div>
                        <div class="math-notation">H = {a, b, c}</div>
                        <p style="margin-top: 8px;"><strong>Result:</strong> G ≠ H and G ≁ H</p>
                        <p style="color: var(--neutral-600); font-size: 0.9rem;">Different elements AND different sizes</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🔍 Key Differences</h3>
                <div class="section-content">
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                            <thead>
                                <tr style="background: linear-gradient(90deg, var(--primary-blue), var(--secondary-purple)); color: white;">
                                    <th style="padding: 16px; text-align: left;">Aspect</th>
                                    <th style="padding: 16px; text-align: left;">Equal Sets</th>
                                    <th style="padding: 16px; text-align: left;">Equivalent Sets</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 12px; font-weight: 500;">Elements</td>
                                    <td style="padding: 12px;">Exactly the same</td>
                                    <td style="padding: 12px;">Can be different</td>
                                </tr>
                                <tr style="background: #f9fafb; border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 12px; font-weight: 500;">Cardinality</td>
                                    <td style="padding: 12px;">Must be same</td>
                                    <td style="padding: 12px;">Must be same</td>
                                </tr>
                                <tr style="border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 12px; font-weight: 500;">Symbol</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace;">A = B</td>
                                    <td style="padding: 12px; font-family: 'JetBrains Mono', monospace;">A ~ B or A ≈ B</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 12px; font-weight: 500;">Implication</td>
                                    <td style="padding: 12px;">Equal ⟹ Equivalent</td>
                                    <td style="padding: 12px;">Equivalent ≠ Equal</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div style="margin-top: 20px; padding: 16px; background: rgba(16, 185, 129, 0.1); border-radius: 8px; border-left: 4px solid var(--accent-green);">
                        <p style="text-align: center; font-weight: 500;">
                            💡 <strong>Remember:</strong> All equal sets are equivalent, but not all equivalent sets are equal!
                        </p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 21: One-to-One Correspondence
    {
        type: 'content',
        title: 'One-to-One Correspondence',
        pageNumber: 21,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🔗 One-to-One Correspondence</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">One-to-One Correspondence (Bijection)</div>
                        <div class="definition-text">
                            A <span class="highlight">one-to-one correspondence</span> between two sets A and B is a pairing where each element of A is matched with exactly one element of B, and vice versa.
                        </div>
                    </div>

                    <p>This concept helps us understand when two sets are equivalent—they have the same "size" or cardinality, even if their elements are completely different.</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🎯 Visual Examples</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Example 1: Perfect Correspondence</div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin: 20px 0;">
                            <div style="text-align: center;">
                                <div class="math-notation" style="margin-bottom: 10px;">A = {1, 2, 3}</div>
                                <div style="display: flex; flex-direction: column; gap: 8px;">
                                    <div style="width: 40px; height: 40px; background: var(--primary-blue); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">1</div>
                                    <div style="width: 40px; height: 40px; background: var(--primary-blue); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">2</div>
                                    <div style="width: 40px; height: 40px; background: var(--primary-blue); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">3</div>
                                </div>
                            </div>

                            <div style="text-align: center; flex: 1; margin: 0 20px;">
                                <svg width="100%" height="150" viewBox="0 0 200 150">
                                    <line x1="20" y1="30" x2="180" y2="30" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#arrowhead)"/>
                                    <line x1="20" y1="75" x2="180" y2="75" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#arrowhead)"/>
                                    <line x1="20" y1="120" x2="180" y2="120" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#arrowhead)"/>
                                    <defs>
                                        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                                            <polygon points="0 0, 10 3.5, 0 7" fill="var(--accent-green)"/>
                                        </marker>
                                    </defs>
                                </svg>
                            </div>

                            <div style="text-align: center;">
                                <div class="math-notation" style="margin-bottom: 10px;">B = {a, b, c}</div>
                                <div style="display: flex; flex-direction: column; gap: 8px;">
                                    <div style="width: 40px; height: 40px; background: var(--error); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">a</div>
                                    <div style="width: 40px; height: 40px; background: var(--error); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">b</div>
                                    <div style="width: 40px; height: 40px; background: var(--error); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">c</div>
                                </div>
                            </div>
                        </div>
                        <p style="text-align: center; color: var(--accent-green); font-weight: 500;">✓ Perfect one-to-one correspondence: A ~ B</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">❌ No Correspondence</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Example 2: Different Cardinalities</div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin: 20px 0;">
                            <div style="text-align: center;">
                                <div class="math-notation" style="margin-bottom: 10px;">C = {1, 2}</div>
                                <div style="display: flex; flex-direction: column; gap: 8px;">
                                    <div style="width: 40px; height: 40px; background: var(--secondary-purple); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">1</div>
                                    <div style="width: 40px; height: 40px; background: var(--secondary-purple); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">2</div>
                                </div>
                            </div>

                            <div style="text-align: center; flex: 1; margin: 0 20px;">
                                <svg width="100%" height="150" viewBox="0 0 200 150">
                                    <line x1="20" y1="45" x2="180" y2="45" stroke="var(--error)" stroke-width="2" stroke-dasharray="5,5"/>
                                    <line x1="20" y1="75" x2="180" y2="105" stroke="var(--error)" stroke-width="2" stroke-dasharray="5,5"/>
                                    <text x="100" y="130" text-anchor="middle" font-size="12" fill="var(--error)">No perfect match!</text>
                                </svg>
                            </div>

                            <div style="text-align: center;">
                                <div class="math-notation" style="margin-bottom: 10px;">D = {x, y, z}</div>
                                <div style="display: flex; flex-direction: column; gap: 8px;">
                                    <div style="width: 40px; height: 40px; background: var(--accent-orange); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">x</div>
                                    <div style="width: 40px; height: 40px; background: var(--accent-orange); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">y</div>
                                    <div style="width: 40px; height: 40px; background: var(--accent-orange); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">z</div>
                                </div>
                            </div>
                        </div>
                        <p style="text-align: center; color: var(--error); font-weight: 500;">✗ No one-to-one correspondence: C ≁ D</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🧮 Properties</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-left: 4px solid var(--accent-green); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">✓ When It Exists</h5>
                            <ul style="font-size: 0.9rem; margin-left: 16px;">
                                <li>Sets have same cardinality</li>
                                <li>Each element has exactly one partner</li>
                                <li>No element is left out</li>
                                <li>Sets are equivalent</li>
                            </ul>
                        </div>

                        <div style="padding: 16px; background: rgba(239, 68, 68, 0.1); border-left: 4px solid var(--error); border-radius: 8px;">
                            <h5 style="color: var(--error); margin-bottom: 8px;">✗ When It Doesn't Exist</h5>
                            <ul style="font-size: 0.9rem; margin-left: 16px;">
                                <li>Different number of elements</li>
                                <li>Some elements have multiple partners</li>
                                <li>Some elements are left unpaired</li>
                                <li>Sets are not equivalent</li>
                            </ul>
                        </div>
                    </div>

                    <div style="margin-top: 20px; padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                        <p style="text-align: center; font-weight: 500;">
                            🎓 <strong>Key Insight:</strong> One-to-one correspondence is the formal way to prove that two sets have the same cardinality, even for infinite sets!
                        </p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 22: Finite vs Infinite Equivalence
    {
        type: 'content',
        title: 'Finite vs Infinite Equivalence',
        pageNumber: 22,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🔢 Finite Set Equivalence</h3>
                <div class="section-content">
                    <p>For finite sets, determining equivalence is straightforward—we simply count the elements. If two finite sets have the same number of elements, they are equivalent.</p>

                    <div class="example-box">
                        <div class="example-title">Finite Set Examples</div>
                        <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center; margin: 16px 0;">
                            <div>
                                <div class="math-notation">A = {dog, cat, bird, fish}</div>
                                <p style="font-size: 0.9rem; color: var(--neutral-600);">|A| = 4</p>
                            </div>
                            <div style="font-size: 1.5rem; color: var(--accent-green);">~</div>
                            <div>
                                <div class="math-notation">B = {1, 2, 3, 4}</div>
                                <p style="font-size: 0.9rem; color: var(--neutral-600);">|B| = 4</p>
                            </div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center;">
                            <div>
                                <div class="math-notation">C = {red, green}</div>
                                <p style="font-size: 0.9rem; color: var(--neutral-600);">|C| = 2</p>
                            </div>
                            <div style="font-size: 1.5rem; color: var(--error);">≁</div>
                            <div>
                                <div class="math-notation">D = {a, b, c}</div>
                                <p style="font-size: 0.9rem; color: var(--neutral-600);">|D| = 3</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">♾️ Infinite Set Equivalence</h3>
                <div class="section-content">
                    <p>For infinite sets, counting is impossible, so we use one-to-one correspondence. Some surprising results emerge!</p>

                    <div class="example-box">
                        <div class="example-title">Surprising Infinite Equivalences</div>
                        
                        <div style="margin: 16px 0; padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--primary-blue); margin-bottom: 8px;">Natural Numbers ~ Even Numbers</h5>
                            <div class="math-notation">ℕ = {1, 2, 3, 4, 5, ...}</div>
                            <div class="math-notation">E = {2, 4, 6, 8, 10, ...}</div>
                            <p style="font-size: 0.9rem; margin-top: 8px;">Correspondence: n ↔ 2n</p>
                        </div>

                        <div style="margin: 16px 0; padding: 16px; background: rgba(34, 197, 94, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">Integers ~ Natural Numbers</h5>
                            <div class="math-notation">ℤ = {..., -2, -1, 0, 1, 2, ...}</div>
                            <div class="math-notation">ℕ = {1, 2, 3, 4, 5, ...}</div>
                            <p style="font-size: 0.9rem; margin-top: 8px;">Even though ℤ seems "twice as big"!</p>
                        </div>

                        <div style="margin: 16px 0; padding: 16px; background: rgba(139, 92, 246, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--secondary-purple); margin-bottom: 8px;">Rational Numbers ~ Natural Numbers</h5>
                            <div class="math-notation">ℚ = {all fractions p/q}</div>
                            <div class="math-notation">ℕ = {1, 2, 3, 4, 5, ...}</div>
                            <p style="font-size: 0.9rem; margin-top: 8px;">Cantor's diagonal method proves this!</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🌊 Cardinality Sizes</h3>
                <div class="section-content">
                    <p>Different types of infinity have different "sizes" or cardinalities:</p>

                    <div style="display: grid; gap: 16px; margin: 20px 0;">
                        <div style="padding: 16px; background: linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(16, 185, 129, 0.05)); border-radius: 8px; border-left: 4px solid var(--accent-green);">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">ℵ₀ (Aleph-null) - Countable Infinity</h5>
                            <p style="font-size: 0.9rem;">Natural numbers, integers, rational numbers</p>
                            <div class="math-notation" style="font-size: 0.85rem;">|ℕ| = |ℤ| = |ℚ| = ℵ₀</div>
                        </div>

                        <div style="padding: 16px; background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.05)); border-radius: 8px; border-left: 4px solid var(--secondary-purple);">
                            <h5 style="color: var(--secondary-purple); margin-bottom: 8px;">ℵ₁ (Aleph-one) - Uncountable Infinity</h5>
                            <p style="font-size: 0.9rem;">Real numbers, complex numbers</p>
                            <div class="math-notation" style="font-size: 0.85rem;">|ℝ| = |ℂ| = ℵ₁ = 2^ℵ₀</div>
                        </div>

                        <div style="padding: 16px; background: linear-gradient(135deg, rgba(249, 115, 22, 0.1), rgba(245, 101, 101, 0.05)); border-radius: 8px; border-left: 4px solid var(--accent-orange);">
                            <h5 style="color: var(--accent-orange); margin-bottom: 8px;">Even Larger Infinities</h5>
                            <p style="font-size: 0.9rem;">Power sets create ever-larger infinities</p>
                            <div class="math-notation" style="font-size: 0.85rem;">|P(ℝ)| = 2^ℵ₁ > ℵ₁</div>
                        </div>
                    </div>

                    <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px; text-align: center;">
                        <p style="font-weight: 500;">
                            🤯 <strong>Mind-blowing fact:</strong> There are infinitely many different sizes of infinity!
                        </p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 23: Subsets & Power Sets
    {
        type: 'content',
        title: 'Subsets & Power Sets',
        pageNumber: 23,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">⊆ Subsets</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Subset (A ⊆ B)</div>
                        <div class="definition-text">
                            Set A is a <span class="highlight">subset</span> of set B (written A ⊆ B) if every element of A is also an element of B.
                            <div class="math-notation" style="margin-top: 8px;">A ⊆ B ⟺ (∀x: x ∈ A ⟹ x ∈ B)</div>
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0;">
                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--primary-blue); margin-bottom: 8px;">⊆ Subset (allows equality)</h5>
                            <p style="font-size: 0.9rem;">A ⊆ B means A is "contained in or equal to" B</p>
                        </div>

                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">⊂ Proper Subset</h5>
                            <p style="font-size: 0.9rem;">A ⊂ B means A ⊆ B and A ≠ B</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📝 Subset Examples</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Example 1: Basic Subsets</div>
                        <div class="math-notation">A = {1, 2}</div>
                        <div class="math-notation">B = {1, 2, 3, 4}</div>
                        <p style="margin: 8px 0;"><strong>Result:</strong> A ⊆ B and A ⊂ B</p>
                        <p style="font-size: 0.9rem; color: var(--neutral-600);">Every element of A (1 and 2) is in B</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 2: Special Subsets</div>
                        <div class="math-notation">∅ ⊆ A (for any set A)</div>
                        <p style="margin: 4px 0; font-size: 0.9rem;">Empty set is subset of every set</p>
                        
                        <div class="math-notation">A ⊆ A (for any set A)</div>
                        <p style="margin: 4px 0; font-size: 0.9rem;">Every set is a subset of itself</p>
                        
                        <div class="math-notation">A ⊆ U (where U is universal set)</div>
                        <p style="margin: 4px 0; font-size: 0.9rem;">Every set is subset of universal set</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 3: Non-Subsets</div>
                        <div class="math-notation">C = {1, 2, 5}</div>
                        <div class="math-notation">D = {1, 2, 3, 4}</div>
                        <p style="margin: 8px 0;"><strong>Result:</strong> C ⊄ D (C is not a subset of D)</p>
                        <p style="font-size: 0.9rem; color: var(--neutral-600);">Because 5 ∈ C but 5 ∉ D</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🔍 Visual Representation</h3>
                <div class="section-content">
                    <div class="venn-diagram">
                        <svg width="100%" height="100%" viewBox="0 0 360 260">
                            <!-- Universal Set -->
                            <rect x="20" y="20" width="320" height="220" fill="rgba(139, 92, 246, 0.1)" stroke="var(--secondary-purple)" stroke-width="2" rx="10"/>
                            <text x="340" y="40" text-anchor="end" class="venn-text" font-size="16" font-weight="bold">U</text>
                            
                            <!-- Set B (larger) -->
                            <circle cx="180" cy="130" r="80" fill="rgba(59, 130, 246, 0.2)" stroke="var(--primary-blue)" stroke-width="3"/>
                            <text x="120" y="90" text-anchor="middle" class="venn-text" font-size="18" font-weight="bold">B</text>
                            
                            <!-- Set A (smaller, inside B) -->
                            <circle cx="160" cy="110" r="40" fill="rgba(34, 197, 94, 0.4)" stroke="var(--accent-green)" stroke-width="3"/>
                            <text x="160" y="115" text-anchor="middle" class="venn-text" font-size="16" font-weight="bold">A</text>
                            
                            <!-- Labels -->
                            <text x="180" y="210" text-anchor="middle" class="venn-text" font-size="14" font-weight="bold">A ⊂ B (A is a proper subset of B)</text>
                        </svg>
                    </div>
                    <p style="text-align: center; color: var(--neutral-600); margin-top: 12px;">
                        Set A is completely contained within set B
                    </p>
                </div>
            </div>
        `
    },

    // Page 24: Power Sets
    {
        type: 'content',
        title: 'Power Sets',
        pageNumber: 24,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🔋 Power Set</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Power Set P(A) or 2^A</div>
                        <div class="definition-text">
                            The <span class="highlight">power set</span> of a set A, denoted P(A) or 2^A, is the set of all subsets of A, including the empty set and A itself.
                            <div class="math-notation" style="margin-top: 8px;">P(A) = {S | S ⊆ A}</div>
                        </div>
                    </div>

                    <p><strong>Key Property:</strong> If |A| = n, then |P(A)| = 2^n</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📝 Power Set Examples</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Example 1: Small Sets</div>
                        <div class="math-notation">A = ∅</div>
                        <div class="math-notation">P(A) = {∅}</div>
                        <p style="margin: 8px 0; font-size: 0.9rem;">|A| = 0, |P(A)| = 2^0 = 1</p>
                        
                        <div class="math-notation" style="margin-top: 16px;">B = {a}</div>
                        <div class="math-notation">P(B) = {∅, {a}}</div>
                        <p style="margin: 8px 0; font-size: 0.9rem;">|B| = 1, |P(B)| = 2^1 = 2</p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 2: Two Elements</div>
                        <div class="math-notation">C = {1, 2}</div>
                        <div class="math-notation">P(C) = {∅, {1}, {2}, {1,2}}</div>
                        <p style="margin: 8px 0; font-size: 0.9rem;">|C| = 2, |P(C)| = 2^2 = 4</p>
                        
                        <div style="margin-top: 12px; padding: 12px; background: rgba(59, 130, 246, 0.1); border-radius: 6px;">
                            <strong>All subsets of {1, 2}:</strong>
                            <ul style="margin-left: 16px; margin-top: 8px; font-size: 0.9rem;">
                                <li>∅ (empty set)</li>
                                <li>{1} (contains only 1)</li>
                                <li>{2} (contains only 2)</li>
                                <li>{1,2} (contains both elements)</li>
                            </ul>
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example 3: Three Elements</div>
                        <div class="math-notation">D = {a, b, c}</div>
                        <div class="math-notation">P(D) = {∅, {a}, {b}, {c}, {a,b}, {a,c}, {b,c}, {a,b,c}}</div>
                        <p style="margin: 8px 0; font-size: 0.9rem;">|D| = 3, |P(D)| = 2^3 = 8</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">📊 Power Set Growth</h3>
                <div class="section-content">
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                            <thead>
                                <tr style="background: linear-gradient(90deg, var(--primary-blue), var(--accent-green)); color: white;">
                                    <th style="padding: 12px; text-align: left;">Set Size |A|</th>
                                    <th style="padding: 12px; text-align: left;">Power Set Size |P(A)|</th>
                                    <th style="padding: 12px; text-align: left;">Growth</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 10px; text-align: center;">0</td>
                                    <td style="padding: 10px; text-align: center;">2^0 = 1</td>
                                    <td style="padding: 10px; text-align: center;">—</td>
                                </tr>
                                <tr style="background: #f9fafb; border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 10px; text-align: center;">1</td>
                                    <td style="padding: 10px; text-align: center;">2^1 = 2</td>
                                    <td style="padding: 10px; text-align: center;">×2</td>
                                </tr>
                                <tr style="border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 10px; text-align: center;">2</td>
                                    <td style="padding: 10px; text-align: center;">2^2 = 4</td>
                                    <td style="padding: 10px; text-align: center;">×2</td>
                                </tr>
                                <tr style="background: #f9fafb; border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 10px; text-align: center;">3</td>
                                    <td style="padding: 10px; text-align: center;">2^3 = 8</td>
                                    <td style="padding: 10px; text-align: center;">×2</td>
                                </tr>
                                <tr style="border-bottom: 1px solid #e5e7eb;">
                                    <td style="padding: 10px; text-align: center;">4</td>
                                    <td style="padding: 10px; text-align: center;">2^4 = 16</td>
                                    <td style="padding: 10px; text-align: center;">×2</td>
                                </tr>
                                <tr style="background: #f9fafb;">
                                    <td style="padding: 10px; text-align: center;">10</td>
                                    <td style="padding: 10px; text-align: center;">2^10 = 1,024</td>
                                    <td style="padding: 10px; text-align: center; color: var(--error); font-weight: bold;">Exponential!</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div style="margin-top: 20px; padding: 16px; background: rgba(239, 68, 68, 0.1); border-radius: 8px; border-left: 4px solid var(--error);">
                        <p style="text-align: center; font-weight: 500;">
                            🚀 <strong>Exponential Growth:</strong> Power sets grow extremely fast! Adding one element doubles the power set size.
                        </p>
                    </div>

                    <div class="definition-box" style="margin-top: 16px;">
                        <div class="definition-title">Why 2^n?</div>
                        <div class="definition-text">
                            For each element, we have 2 choices: include it in a subset or not. With n elements, we have 2 × 2 × ... × 2 (n times) = 2^n total combinations.
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // Page 25: Subset Properties and Rules
    {
        type: 'content',
        title: 'Subset Properties and Rules',
        pageNumber: 25,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">📏 Subset Properties</h3>
                <div class="section-content">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div class="definition-box">
                            <div class="definition-title">Reflexive Property</div>
                            <div class="definition-text">
                                Every set is a subset of itself
                                <div class="math-notation" style="margin-top: 8px;">A ⊆ A (for any set A)</div>
                            </div>
                        </div>

                        <div class="definition-box">
                            <div class="definition-title">Transitive Property</div>
                            <div class="definition-text">
                                If A ⊆ B and B ⊆ C, then A ⊆ C
                                <div class="math-notation" style="margin-top: 8px;">A ⊆ B ∧ B ⊆ C ⟹ A ⊆ C</div>
                            </div>
                        </div>
                    </div>

                    <div style="margin-top: 20px;">
                        <div class="definition-box">
                            <div class="definition-title">Anti-symmetric Property</div>
                            <div class="definition-text">
                                If A ⊆ B and B ⊆ A, then A = B
                                <div class="math-notation" style="margin-top: 8px;">A ⊆ B ∧ B ⊆ A ⟺ A = B</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🧮 Important Subset Rules</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 16px;">
                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-left: 4px solid var(--primary-blue); border-radius: 8px;">
                            <h5 style="color: var(--primary-blue); margin-bottom: 8px;">Empty Set Rule</h5>
                            <div class="math-notation">∅ ⊆ A (for any set A)</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">The empty set is a subset of every set</p>
                        </div>

                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-left: 4px solid var(--accent-green); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">Universal Set Rule</h5>
                            <div class="math-notation">A ⊆ U (for any set A in universal set U)</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Every set is a subset of the universal set</p>
                        </div>

                        <div style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-left: 4px solid var(--secondary-purple); border-radius: 8px;">
                            <h5 style="color: var(--secondary-purple); margin-bottom: 8px;">Intersection Rule</h5>
                            <div class="math-notation">A ∩ B ⊆ A and A ∩ B ⊆ B</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">The intersection is a subset of both sets</p>
                        </div>

                        <div style="padding: 16px; background: rgba(249, 115, 22, 0.1); border-left: 4px solid var(--accent-orange); border-radius: 8px;">
                            <h5 style="color: var(--accent-orange); margin-bottom: 8px;">Union Rule</h5>
                            <div class="math-notation">A ⊆ A ∪ B and B ⊆ A ∪ B</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Both sets are subsets of their union</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🎯 Proving Subset Relations</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Method: To prove A ⊆ B</div>
                        <div style="margin: 12px 0; padding: 12px; background: rgba(59, 130, 246, 0.1); border-radius: 6px;">
                            <strong>Step 1:</strong> Take an arbitrary element x ∈ A<br>
                            <strong>Step 2:</strong> Show that x ∈ B<br>
                            <strong>Step 3:</strong> Conclude A ⊆ B
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Example Proof</div>
                        <div style="margin: 12px 0;">
                            <strong>Claim:</strong> If A ⊆ B, then A ∩ C ⊆ B ∩ C
                        </div>
                        
                        <div style="padding: 12px; background: rgba(34, 197, 94, 0.1); border-radius: 6px; font-size: 0.9rem; line-height: 1.5;">
                            <strong>Proof:</strong><br>
                            Let x ∈ A ∩ C<br>
                            Then x ∈ A and x ∈ C<br>
                            Since A ⊆ B, we have x ∈ B<br>
                            Since x ∈ B and x ∈ C, we have x ∈ B ∩ C<br>
                            Therefore, A ∩ C ⊆ B ∩ C ✓
                        </div>
                    </div>

                    <div style="margin-top: 16px; padding: 16px; background: rgba(16, 185, 129, 0.1); border-radius: 8px;">
                        <p style="text-align: center; font-weight: 500;">
                            💡 <strong>Pro Tip:</strong> To prove set equality A = B, prove both A ⊆ B and B ⊆ A
                        </p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 26: Cardinality of Sets
    {
        type: 'content',
        title: 'Cardinality of Sets',
        pageNumber: 26,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🔢 What is Cardinality?</h3>
                <div class="section-content">
                    <div class="definition-box">
                        <div class="definition-title">Cardinality |A| or n(A)</div>
                        <div class="definition-text">
                            The <span class="highlight">cardinality</span> of a set A, denoted |A| or n(A), is the number of elements in the set. It measures the "size" of the set.
                        </div>
                    </div>

                    <p>Cardinality helps us compare set sizes, work with probability, and understand the fundamental concept of counting in mathematics.</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📝 Basic Cardinality Examples</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Finite Set Cardinalities</div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 16px; margin: 12px 0;">
                            <div class="math-notation">∅</div>
                            <div style="color: var(--accent-green); font-weight: 500;">|∅| = 0</div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 16px; margin: 12px 0;">
                            <div class="math-notation">{a}</div>
                            <div style="color: var(--accent-green); font-weight: 500;">|{a}| = 1</div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 16px; margin: 12px 0;">
                            <div class="math-notation">{1, 2, 3, 4, 5}</div>
                            <div style="color: var(--accent-green); font-weight: 500;">|{1, 2, 3, 4, 5}| = 5</div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 16px; margin: 12px 0;">
                            <div class="math-notation">{red, blue, red, green}</div>
                            <div style="color: var(--accent-green); font-weight: 500;">|{red, blue, green}| = 3</div>
                        </div>
                        
                        <p style="font-size: 0.9rem; color: var(--neutral-600); margin-top: 8px;">
                            Note: Repeated elements are counted only once!
                        </p>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Infinite Set Cardinalities</div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 16px; margin: 12px 0;">
                            <div class="math-notation">ℕ = {1, 2, 3, ...}</div>
                            <div style="color: var(--secondary-purple); font-weight: 500;">|ℕ| = ℵ₀</div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 16px; margin: 12px 0;">
                            <div class="math-notation">ℤ = {..., -1, 0, 1, ...}</div>
                            <div style="color: var(--secondary-purple); font-weight: 500;">|ℤ| = ℵ₀</div>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 16px; margin: 12px 0;">
                            <div class="math-notation">ℝ = all real numbers</div>
                            <div style="color: var(--error); font-weight: 500;">|ℝ| = ℵ₁</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🧮 Cardinality Rules and Formulas</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 16px;">
                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-left: 4px solid var(--primary-blue); border-radius: 8px;">
                            <h5 style="color: var(--primary-blue); margin-bottom: 8px;">Union Formula (Inclusion-Exclusion)</h5>
                            <div class="math-notation">|A ∪ B| = |A| + |B| - |A ∩ B|</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Subtract intersection to avoid double counting</p>
                        </div>

                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-left: 4px solid var(--accent-green); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">Disjoint Union</h5>
                            <div class="math-notation">If A ∩ B = ∅, then |A ∪ B| = |A| + |B|</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">When sets don't overlap, just add their sizes</p>
                        </div>

                        <div style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-left: 4px solid var(--secondary-purple); border-radius: 8px;">
                            <h5 style="color: var(--secondary-purple); margin-bottom: 8px;">Cartesian Product</h5>
                            <div class="math-notation">|A × B| = |A| × |B|</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">All ordered pairs from A and B</p>
                        </div>

                        <div style="padding: 16px; background: rgba(249, 115, 22, 0.1); border-left: 4px solid var(--accent-orange); border-radius: 8px;">
                            <h5 style="color: var(--accent-orange); margin-bottom: 8px;">Power Set</h5>
                            <div class="math-notation">|P(A)| = 2^|A|</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Number of all possible subsets</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📊 Practical Example</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Student Survey Problem</div>
                        <div style="margin: 12px 0;">
                            <strong>Given:</strong>
                            <div class="math-notation">Math students: |M| = 25</div>
                            <div class="math-notation">Physics students: |P| = 20</div>
                            <div class="math-notation">Both subjects: |M ∩ P| = 8</div>
                        </div>
                        
                        <div style="margin: 12px 0; padding: 12px; background: rgba(59, 130, 246, 0.1); border-radius: 6px;">
                            <strong>Find: Students taking at least one subject</strong>
                            <div class="math-notation">|M ∪ P| = |M| + |P| - |M ∩ P|</div>
                            <div class="math-notation">|M ∪ P| = 25 + 20 - 8 = 37</div>
                        </div>
                        
                        <div style="margin: 12px 0; padding: 12px; background: rgba(34, 197, 94, 0.1); border-radius: 6px;">
                            <strong>Breakdown:</strong>
                            <ul style="margin-left: 16px; font-size: 0.9rem;">
                                <li>Only Math: 25 - 8 = 17 students</li>
                                <li>Only Physics: 20 - 8 = 12 students</li>
                                <li>Both subjects: 8 students</li>
                                <li><strong>Total: 17 + 12 + 8 = 37 students</strong></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // Page 27: Advanced Cardinality Concepts
    {
        type: 'content',
        title: 'Advanced Cardinality Concepts',
        pageNumber: 27,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">♾️ Types of Infinity</h3>
                <div class="section-content">
                    <p>Not all infinities are equal! Georg Cantor showed that there are different "sizes" of infinity, leading to one of the most beautiful and surprising discoveries in mathematics.</p>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0;">
                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(34, 197, 94, 0.1), rgba(16, 185, 129, 0.05)); border-radius: 12px; border: 2px solid rgba(34, 197, 94, 0.2);">
                            <h4 style="color: var(--accent-green); margin-bottom: 12px; text-align: center;">Countable Infinity</h4>
                            <div class="math-notation" style="text-align: center; margin-bottom: 8px;">ℵ₀ (Aleph-null)</div>
                            <ul style="font-size: 0.9rem; margin-left: 16px;">
                                <li>Natural numbers ℕ</li>
                                <li>Integers ℤ</li>
                                <li>Rational numbers ℚ</li>
                                <li>Even numbers, odd numbers</li>
                            </ul>
                        </div>

                        <div style="padding: 20px; background: linear-gradient(145deg, rgba(139, 92, 246, 0.1), rgba(124, 58, 237, 0.05)); border-radius: 12px; border: 2px solid rgba(139, 92, 246, 0.2);">
                            <h4 style="color: var(--secondary-purple); margin-bottom: 12px; text-align: center;">Uncountable Infinity</h4>
                            <div class="math-notation" style="text-align: center; margin-bottom: 8px;">ℵ₁ = 2^ℵ₀</div>
                            <ul style="font-size: 0.9rem; margin-left: 16px;">
                                <li>Real numbers ℝ</li>
                                <li>Irrational numbers</li>
                                <li>Complex numbers ℂ</li>
                                <li>Points on a line</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🎲 Cantor's Diagonal Argument</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Proving ℝ is Uncountable</div>
                        <p style="margin-bottom: 12px;">Cantor proved that real numbers cannot be put in one-to-one correspondence with natural numbers using this clever argument:</p>
                        
                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px; margin: 16px 0;">
                            <strong>The Diagonal Method:</strong>
                            <div style="font-family: 'JetBrains Mono', monospace; font-size: 0.9rem; margin: 12px 0; line-height: 1.6;">
                                1st number: 0.<span style="background: var(--error); color: white; padding: 2px;">3</span>14159...<br>
                                2nd number: 0.2<span style="background: var(--error); color: white; padding: 2px;">7</span>1828...<br>
                                3rd number: 0.41<span style="background: var(--error); color: white; padding: 2px;">4</span>213...<br>
                                4th number: 0.577<span style="background: var(--error); color: white; padding: 2px;">2</span>15...<br>
                                ...<br>
                                <strong>New number: 0.????...</strong>
                            </div>
                            <p style="font-size: 0.9rem;">Create a new number by changing each diagonal digit. This number cannot be in the list, proving the list is incomplete!</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🌟 Cardinality Hierarchy</h3>
                <div class="section-content">
                    <div style="text-align: center; margin: 20px 0;">
                        <svg width="100%" height="300" viewBox="0 0 400 300">
                            <!-- Base level - Finite -->
                            <rect x="150" y="240" width="100" height="40" fill="var(--accent-green)" rx="8"/>
                            <text x="200" y="265" text-anchor="middle" fill="white" font-weight="bold" font-size="14">Finite Sets</text>
                            <text x="200" y="285" text-anchor="middle" fill="white" font-size="10">0, 1, 2, 3, ...</text>
                            
                            <!-- Arrow up -->
                            <path d="M200,240 L200,200" stroke="var(--neutral-600)" stroke-width="2" marker-end="url(#arrowup)"/>
                            
                            <!-- Level 1 - Countable Infinite -->
                            <rect x="150" y="160" width="100" height="40" fill="var(--primary-blue)" rx="8"/>
                            <text x="200" y="185" text-anchor="middle" fill="white" font-weight="bold" font-size="14">ℵ₀</text>
                            <text x="200" y="205" text-anchor="middle" fill="white" font-size="10">ℕ, ℤ, ℚ</text>
                            
                            <!-- Arrow up -->
                            <path d="M200,160 L200,120" stroke="var(--neutral-600)" stroke-width="2" marker-end="url(#arrowup)"/>
                            
                            <!-- Level 2 - Uncountable -->
                            <rect x="150" y="80" width="100" height="40" fill="var(--secondary-purple)" rx="8"/>
                            <text x="200" y="105" text-anchor="middle" fill="white" font-weight="bold" font-size="14">ℵ₁</text>
                            <text x="200" y="125" text-anchor="middle" fill="white" font-size="10">ℝ, ℂ</text>
                            
                            <!-- Arrow up -->
                            <path d="M200,80 L200,40" stroke="var(--neutral-600)" stroke-width="2" marker-end="url(#arrowup)"/>
                            
                            <!-- Level 3 - Even larger -->
                            <rect x="150" y="20" width="100" height="20" fill="var(--error)" rx="8"/>
                            <text x="200" y="35" text-anchor="middle" fill="white" font-weight="bold" font-size="12">ℵ₂, ℵ₃, ...</text>
                            
                            <defs>
                                <marker id="arrowup" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                                    <polygon points="0 0, 8 3, 0 6" fill="var(--neutral-600)"/>
                                </marker>
                            </defs>
                        </svg>
                    </div>

                    <div style="display: grid; gap: 12px;">
                        <div style="padding: 12px; background: rgba(34, 197, 94, 0.1); border-radius: 6px; text-align: center;">
                            <strong>|P(ℕ)| = 2^ℵ₀ = ℵ₁</strong><br>
                            <span style="font-size: 0.9rem;">Power set of natural numbers has cardinality of reals</span>
                        </div>
                        
                        <div style="padding: 12px; background: rgba(139, 92, 246, 0.1); border-radius: 6px; text-align: center;">
                            <strong>|P(ℝ)| = 2^ℵ₁ > ℵ₁</strong><br>
                            <span style="font-size: 0.9rem;">Power set of reals is even larger!</span>
                        </div>

                        <div style="padding: 12px; background: rgba(249, 115, 22, 0.1); border-radius: 6px; text-align: center;">
                            <strong>Cantor's Theorem: |P(A)| > |A|</strong><br>
                            <span style="font-size: 0.9rem;">There's no largest infinity!</span>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // Page 28: Applications of Cardinality
    {
        type: 'content',
        title: 'Applications of Cardinality',
        pageNumber: 28,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🎯 Real-World Applications</h3>
                <div class="section-content">
                    <p>Cardinality isn't just abstract mathematics—it has practical applications in computer science, statistics, database theory, and many other fields.</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">💻 Computer Science Applications</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 16px;">
                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-left: 4px solid var(--primary-blue); border-radius: 8px;">
                            <h5 style="color: var(--primary-blue); margin-bottom: 8px;">Database Operations</h5>
                            <div class="math-notation" style="font-size: 0.9rem;">|Users ∪ Admins| = Total account holders</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Calculate total users, find overlaps in permissions</p>
                        </div>

                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-left: 4px solid var(--accent-green); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">Algorithm Complexity</h5>
                            <div class="math-notation" style="font-size: 0.9rem;">|P(A)| = 2^n → Exponential time</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Power sets help analyze computational complexity</p>
                        </div>

                        <div style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-left: 4px solid var(--secondary-purple); border-radius: 8px;">
                            <h5 style="color: var(--secondary-purple); margin-bottom: 8px;">Data Structures</h5>
                            <div class="math-notation" style="font-size: 0.9rem;">Hash table size ≈ |Data set|</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Optimize storage based on data set cardinality</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">📊 Statistics & Probability</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Survey Analysis Example</div>
                        <div style="margin: 16px 0;">
                            <strong>Market Research Survey:</strong>
                            <div class="math-notation">Coffee drinkers: |C| = 150</div>
                            <div class="math-notation">Tea drinkers: |T| = 120</div>
                            <div class="math-notation">Both beverages: |C ∩ T| = 45</div>
                            <div class="math-notation">Total surveyed: |U| = 300</div>
                        </div>
                        
                        <div style="padding: 12px; background: rgba(34, 197, 94, 0.1); border-radius: 6px;">
                            <strong>Analysis:</strong>
                            <ul style="margin-left: 16px; font-size: 0.9rem;">
                                <li>At least one beverage: |C ∪ T| = 150 + 120 - 45 = 225</li>
                                <li>Only coffee: |C - T| = 150 - 45 = 105</li>
                                <li>Only tea: |T - C| = 120 - 45 = 75</li>
                                <li>Neither beverage: |U| - |C ∪ T| = 300 - 225 = 75</li>
                            </ul>
                        </div>
                    </div>

                    <div class="example-box">
                        <div class="example-title">Probability Calculations</div>
                        <div style="margin: 12px 0;">
                            <div class="math-notation">P(Coffee) = |C|/|U| = 150/300 = 0.5</div>
                            <div class="math-notation">P(Tea) = |T|/|U| = 120/300 = 0.4</div>
                            <div class="math-notation">P(Both) = |C ∩ T|/|U| = 45/300 = 0.15</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🧬 Biology & Genetics</h3>
                <div class="section-content">
                    <div class="example-box">
                        <div class="example-title">Genetic Combinations</div>
                        <div style="margin: 12px 0;">
                            <strong>DNA Sequences:</strong>
                            <div class="math-notation">Bases = {A, T, G, C}, |Bases| = 4</div>
                            <div class="math-notation">3-base codons: |Bases³| = 4³ = 64</div>
                            <div class="math-notation">Amino acids coded: 20 + stop signals</div>
                        </div>
                        
                        <p style="font-size: 0.9rem; margin-top: 8px;">The redundancy in the genetic code (64 codons for ~21 outcomes) provides error tolerance in DNA translation.</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🎮 Game Theory & Cryptography</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 16px;">
                        <div style="padding: 16px; background: rgba(249, 115, 22, 0.1); border-left: 4px solid var(--accent-orange); border-radius: 8px;">
                            <h5 style="color: var(--accent-orange); margin-bottom: 8px;">Password Security</h5>
                            <div class="math-notation" style="font-size: 0.9rem;">|26-char passwords| = 26^n</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Longer passwords exponentially increase security</p>
                        </div>

                        <div style="padding: 16px; background: rgba(234, 179, 8, 0.1); border-left: 4px solid var(--warning); border-radius: 8px;">
                            <h5 style="color: var(--warning); margin-bottom: 8px;">Game Strategies</h5>
                            <div class="math-notation" style="font-size: 0.9rem;">|Strategy space| = |Actions|^|Decisions|</div>
                            <p style="font-size: 0.9rem; margin-top: 4px;">Chess has ~10^120 possible game states</p>
                        </div>
                    </div>

                    <div style="margin-top: 20px; padding: 16px; background: rgba(16, 185, 129, 0.1); border-radius: 8px;">
                        <p style="text-align: center; font-weight: 500;">
                            🔑 <strong>Key Insight:</strong> Understanding cardinality helps us analyze complexity, security, and optimize solutions in real-world problems.
                        </p>
                    </div>
                </div>
            </div>
        `
    },

    // Page 29: Summary & Review
    {
        type: 'content',
        title: 'Summary & Review',
        pageNumber: 29,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">🎓 What We've Learned</h3>
                <div class="section-content">
                    <p>Congratulations! You've completed a comprehensive journey through set theory. Let's review the key concepts and test your understanding.</p>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">📚 Key Concepts Summary</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 12px;">
                        <div style="padding: 12px; background: rgba(59, 130, 246, 0.1); border-left: 4px solid var(--primary-blue); border-radius: 8px;">
                            <strong style="color: var(--primary-blue);">Sets & Membership:</strong>
                            <span style="font-size: 0.9rem;">Well-defined collections, ∈ and ∉ notation</span>
                        </div>

                        <div style="padding: 12px; background: rgba(34, 197, 94, 0.1); border-left: 4px solid var(--accent-green); border-radius: 8px;">
                            <strong style="color: var(--accent-green);">Set Operations:</strong>
                            <span style="font-size: 0.9rem;">Union (∪), Intersection (∩), Difference (−), Complement (ᶜ)</span>
                        </div>

                        <div style="padding: 12px; background: rgba(139, 92, 246, 0.1); border-left: 4px solid var(--secondary-purple); border-radius: 8px;">
                            <strong style="color: var(--secondary-purple);">Relationships:</strong>
                            <span style="font-size: 0.9rem;">Equal vs Equivalent sets, Subsets (⊆), Proper subsets (⊂)</span>
                        </div>

                        <div style="padding: 12px; background: rgba(249, 115, 22, 0.1); border-left: 4px solid var(--accent-orange); border-radius: 8px;">
                            <strong style="color: var(--accent-orange);">Advanced Topics:</strong>
                            <span style="font-size: 0.9rem;">Power sets P(A), Cardinality |A|, Infinite sets</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">🧪 Quick Review Quiz</h3>
                <div class="section-content">
                    <div class="quiz-container">
                        <div class="quiz-question">1. If A = {1, 2, 3} and B = {2, 3, 4}, what is A ∪ B?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">{1, 2, 3, 2, 3, 4}</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, true)">{1, 2, 3, 4}</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">{2, 3}</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">{1, 4}</div>
                        </div>
                    </div>

                    <div class="quiz-container">
                        <div class="quiz-question">2. What is the cardinality of P({a, b})?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">2</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">3</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, true)">4</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">8</div>
                        </div>
                    </div>

                    <div class="quiz-container">
                        <div class="quiz-question">3. Which statement is always true?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">A ∪ B = A ∩ B</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, true)">∅ ⊆ A</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">|A ∪ B| = |A| + |B|</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">A = B if |A| = |B|</div>
                        </div>
                    </div>

                    <div class="quiz-container">
                        <div class="quiz-question">4. If U = {1,2,3,4,5} and A = {1,3,5}, what is Aᶜ?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">{1, 3, 5}</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, true)">{2, 4}</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">{1, 2, 3, 4, 5}</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">∅</div>
                        </div>
                    </div>

                    <div class="quiz-container">
                        <div class="quiz-question">5. What does A ~ B mean?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">A and B are equal</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, true)">A and B have the same cardinality</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">A is a subset of B</div>
                            <div class="quiz-option" onclick="selectQuizOption(this, false)">A and B are disjoint</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🚀 Next Steps</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 16px;">
                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">📖 Further Reading</h5>
                            <ul style="font-size: 0.9rem; margin-left: 16px;">
                                <li>Advanced Set Theory (ZFC Axioms)</li>
                                <li>Boolean Algebra and Logic</li>
                                <li>Graph Theory and Combinatorics</li>
                            </ul>
                        </div>

                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                            <h5 style="color: var(--primary-blue); margin-bottom: 8px;">💻 Applications to Explore</h5>
                            <ul style="font-size: 0.9rem; margin-left: 16px;">
                                <li>Database Query Optimization</li>
                                <li>Machine Learning Feature Selection</li>
                                <li>Cryptography and Security</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `
    },

    // Page 30: References & Credits
    {
        type: 'content',
        title: 'References & Credits',
        pageNumber: 30,
        content: `
            <div class="section fade-in">
                <h3 class="section-title">📚 References</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 16px;">
                        <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-left: 4px solid var(--primary-blue); border-radius: 8px;">
                            <h5 style="color: var(--primary-blue); margin-bottom: 8px;">📖 Textbooks</h5>
                            <ul style="font-size: 0.9rem; margin-left: 16px; line-height: 1.6;">
                                <li>Halmos, P. R. (1960). <em>Naive Set Theory</em>. Van Nostrand.</li>
                                <li>Enderton, H. B. (1977). <em>Elements of Set Theory</em>. Academic Press.</li>
                                <li>Rosen, K. H. (2019). <em>Discrete Mathematics and Its Applications</em>. McGraw-Hill.</li>
                                <li>Chartrand, G. & Zhang, P. (2012). <em>A First Course in Graph Theory</em>. Dover Publications.</li>
                            </ul>
                        </div>

                        <div style="padding: 16px; background: rgba(34, 197, 94, 0.1); border-left: 4px solid var(--accent-green); border-radius: 8px;">
                            <h5 style="color: var(--accent-green); margin-bottom: 8px;">🌐 Online Resources</h5>
                            <ul style="font-size: 0.9rem; margin-left: 16px; line-height: 1.6;">
                                <li>Khan Academy - Set Theory Course</li>
                                <li>MIT OpenCourseWare - Mathematics for Computer Science</li>
                                <li>Stanford Encyclopedia of Philosophy - Set Theory</li>
                                <li>Wolfram MathWorld - Set Theory Topics</li>
                            </ul>
                        </div>

                        <div style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-left: 4px solid var(--secondary-purple); border-radius: 8px;">
                            <h5 style="color: var(--secondary-purple); margin-bottom: 8px;">👥 Historical Contributors</h5>
                            <ul style="font-size: 0.9rem; margin-left: 16px; line-height: 1.6;">
                                <li><strong>Georg Cantor (1845-1918)</strong> - Founder of set theory</li>
                                <li><strong>Bertrand Russell (1872-1970)</strong> - Russell's Paradox</li>
                                <li><strong>Ernst Zermelo (1871-1953)</strong> - ZFC Axioms</li>
                                <li><strong>Abraham Fraenkel (1891-1965)</strong> - ZFC Axioms</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section slide-in-left">
                <h3 class="section-title">🏆 Acknowledgments</h3>
                <div class="section-content">
                    <div style="text-align: center; padding: 20px; background: linear-gradient(145deg, rgba(249, 115, 22, 0.1), rgba(245, 101, 101, 0.05)); border-radius: 12px;">
                        <div style="font-size: 3rem; margin-bottom: 16px;">🎓</div>
                        <h4 style="color: var(--accent-orange); margin-bottom: 12px;">Thank You for Learning!</h4>
                        <p style="font-size: 1.1rem; line-height: 1.6; color: var(--neutral-700);">
                            This interactive digital book was created to make set theory accessible and engaging for students of discrete mathematics. We hope it has helped you build a strong foundation in these fundamental concepts.
                        </p>
                    </div>

                    <div style="margin-top: 20px; text-align: center; font-size: 0.9rem; color: var(--neutral-600);">
                        <p><strong>Interactive Features:</strong> Animations, Venn diagrams, and practice exercises</p>
                        <p><strong>Educational Design:</strong> Progressive complexity with visual learning aids</p>
                        <p><strong>Responsive Layout:</strong> Optimized for desktop, tablet, and mobile devices</p>
                    </div>
                </div>
            </div>

            <div class="section slide-in-right">
                <h3 class="section-title">💡 About This Book</h3>
                <div class="section-content">
                    <div style="display: grid; gap: 12px;">
                        <div style="padding: 12px; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                            <strong style="color: var(--primary-blue);">Version:</strong>
                            <span style="font-size: 0.9rem;">1.0 - Complete Set Theory Foundation</span>
                        </div>

                        <div style="padding: 12px; background: rgba(34, 197, 94, 0.1); border-radius: 8px;">
                            <strong style="color: var(--accent-green);">Technology:</strong>
                            <span style="font-size: 0.9rem;">HTML5, CSS3, JavaScript, Interactive Animations</span>
                        </div>

                        <div style="padding: 12px; background: rgba(139, 92, 246, 0.1); border-radius: 8px;">
                            <strong style="color: var(--secondary-purple);">Topics Covered:</strong>
                            <span style="font-size: 0.9rem;">30 comprehensive pages from basic concepts to advanced applications</span>
                        </div>

                        <div style="padding: 12px; background: rgba(249, 115, 22, 0.1); border-radius: 8px;">
                            <strong style="color: var(--accent-orange);">Learning Objectives:</strong>
                            <span style="font-size: 0.9rem;">Master set theory fundamentals for discrete mathematics success</span>
                        </div>
                    </div>

                    <div style="margin-top: 20px; text-align: center; padding: 16px; background: rgba(16, 185, 129, 0.1); border-radius: 8px;">
                        <div style="font-size: 2rem; margin-bottom: 8px;">🌟</div>
                        <p style="font-weight: 500; color: var(--neutral-700);">
                            <em>"The only way to learn mathematics is to do mathematics."</em><br>
                            — Paul Halmos
                        </p>
                    </div>
                </div>
            </div>
        `
    }
];