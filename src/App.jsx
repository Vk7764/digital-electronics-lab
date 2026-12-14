import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Cpu,
  Zap,
  Play,
  Pause,
  StepForward,
  Plus,
  Trash2,
  RotateCcw,
  Volume2,
  VolumeX,
  BookOpen,
  HelpCircle,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Monitor,
  Smartphone,
  Check,
  X,
  ChevronRight,
  Activity,
  Sliders,
  Layers,
  GraduationCap
} from 'lucide-react';

/**
 * ============================================================================
 * DIGILAB — DIGITAL ELECTRONICS & LOGIC DESIGN VIRTUAL LAB
 * Classroom-Ready Interactive Breadboard, 10-Experiment Syllabus, Live Truth
 * Tables, Boolean Step-by-Step Tracer, and 5-Channel Digital Logic Analyzer
 * ============================================================================
 */

const LAB_THEMES = {
  cyan: {
    id: 'cyan',
    name: 'Dark Lab Cyan',
    isLight: false,
    bg: '#060A0F',
    boardBg: '#080E16',
    panel: '#0B121D',
    panelAlt: '#111B2B',
    border: '#1D2D44',
    gridDot: 'rgba(56, 189, 248, 0.14)',
    gridLine: 'rgba(56, 189, 248, 0.04)',
    wireHigh: '#38BDF8',
    wireHighGlow: 'rgba(56, 189, 248, 0.55)',
    wireLow: '#2A3B52',
    gateFill: '#0F1929',
    gateStroke: '#4B6B94',
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.16)',
    highBadge: '#10B981',
    lowBadge: '#64748B',
    text: '#E6F1FF',
    muted: '#7B93B2'
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald PCB',
    isLight: false,
    bg: '#070B09',
    boardBg: '#09110D',
    panel: '#0D1712',
    panelAlt: '#13221B',
    border: '#1F382C',
    gridDot: 'rgba(16, 185, 129, 0.16)',
    gridLine: 'rgba(16, 185, 129, 0.045)',
    wireHigh: '#10B981',
    wireHighGlow: 'rgba(16, 185, 129, 0.55)',
    wireLow: '#253D32',
    gateFill: '#101F18',
    gateStroke: '#3D7A5E',
    accent: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.16)',
    highBadge: '#10B981',
    lowBadge: '#64748B',
    text: '#E4FCEB',
    muted: '#709682'
  },
  whiteboard: {
    id: 'whiteboard',
    name: 'Classroom Whiteboard Light',
    isLight: true,
    bg: '#F8FAFC',
    boardBg: '#FFFFFF',
    panel: '#F1F5F9',
    panelAlt: '#E2E8F0',
    border: '#CBD5E1',
    gridDot: 'rgba(15, 23, 42, 0.14)',
    gridLine: 'rgba(15, 23, 42, 0.04)',
    wireHigh: '#0284C7',
    wireHighGlow: 'rgba(2, 132, 199, 0.35)',
    wireLow: '#94A3B8',
    gateFill: '#F8FAFC',
    gateStroke: '#334155',
    accent: '#0284C7',
    accentSoft: 'rgba(2, 132, 199, 0.12)',
    highBadge: '#16A34A',
    lowBadge: '#64748B',
    text: '#0F172A',
    muted: '#475569'
  },
  amber: {
    id: 'amber',
    name: 'Amber Oscilloscope',
    isLight: false,
    bg: '#090704',
    boardBg: '#0E0B06',
    panel: '#151009',
    panelAlt: '#20180D',
    border: '#3B2D18',
    gridDot: 'rgba(245, 158, 11, 0.16)',
    gridLine: 'rgba(245, 158, 11, 0.045)',
    wireHigh: '#F59E0B',
    wireHighGlow: 'rgba(245, 158, 11, 0.5)',
    wireLow: '#42331D',
    gateFill: '#1B140B',
    gateStroke: '#8A6732',
    accent: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    highBadge: '#F59E0B',
    lowBadge: '#78716C',
    text: '#FFF7E8',
    muted: '#9C8565'
  }
};

/**
 * Component Specifications (Inputs, Outputs, Dimensions, Truth Tables)
 */
const COMPONENT_SPECS = {
  SWITCH: {
    label: 'Toggle Switch',
    short: 'SW',
    w: 76,
    h: 46,
    inputs: [],
    outputs: ['Q'],
    ic: 'SPDT Input',
    desc: 'Interactive manual logic input source (0 = GND / LOW, 1 = +5V / HIGH).'
  },
  CLOCK: {
    label: 'Clock Generator',
    short: 'CLK',
    w: 82,
    h: 48,
    inputs: [],
    outputs: ['CLK'],
    ic: '555 Astable',
    desc: 'Square-wave clock pulse generator driving sequential flip-flops & counters.'
  },
  AND: {
    label: 'AND Gate',
    short: 'AND',
    w: 88,
    h: 54,
    inputs: ['A', 'B'],
    outputs: ['Y'],
    ic: 'IC 7408',
    formula: 'Y = A · B',
    desc: 'Outputs HIGH (1) only when ALL inputs are HIGH (1).',
    truthRows: [
      ['0', '0', '0'],
      ['0', '1', '0'],
      ['1', '0', '0'],
      ['1', '1', '1']
    ]
  },
  OR: {
    label: 'OR Gate',
    short: 'OR',
    w: 88,
    h: 54,
    inputs: ['A', 'B'],
    outputs: ['Y'],
    ic: 'IC 7432',
    formula: 'Y = A + B',
    desc: 'Outputs HIGH (1) when AT LEAST ONE input is HIGH (1).',
    truthRows: [
      ['0', '0', '0'],
      ['0', '1', '1'],
      ['1', '0', '1'],
      ['1', '1', '1']
    ]
  },
  NOT: {
    label: 'NOT Inverter',
    short: 'NOT',
    w: 82,
    h: 48,
    inputs: ['A'],
    outputs: ['Y'],
    ic: 'IC 7404',
    formula: 'Y = Ā',
    desc: 'Inverts the input logic state (0 becomes 1, 1 becomes 0).',
    truthRows: [
      ['0', '1'],
      ['1', '0']
    ]
  },
  NAND: {
    label: 'NAND Gate',
    short: 'NAND',
    w: 92,
    h: 54,
    inputs: ['A', 'B'],
    outputs: ['Y'],
    ic: 'IC 7400',
    formula: 'Y = (A · B)′',
    desc: 'Universal gate: outputs LOW (0) only when both inputs are HIGH (1).',
    truthRows: [
      ['0', '0', '1'],
      ['0', '1', '1'],
      ['1', '0', '1'],
      ['1', '1', '0']
    ]
  },
  NOR: {
    label: 'NOR Gate',
    short: 'NOR',
    w: 92,
    h: 54,
    inputs: ['A', 'B'],
    outputs: ['Y'],
    ic: 'IC 7402',
    formula: 'Y = (A + B)′',
    desc: 'Universal gate: outputs HIGH (1) only when both inputs are LOW (0).',
    truthRows: [
      ['0', '0', '1'],
      ['0', '1', '0'],
      ['1', '0', '0'],
      ['1', '1', '0']
    ]
  },
  XOR: {
    label: 'XOR Gate',
    short: 'XOR',
    w: 92,
    h: 54,
    inputs: ['A', 'B'],
    outputs: ['Y'],
    ic: 'IC 7486',
    formula: 'Y = A ⊕ B',
    desc: 'Exclusive-OR: outputs HIGH (1) when inputs are DIFFERENT.',
    truthRows: [
      ['0', '0', '0'],
      ['0', '1', '1'],
      ['1', '0', '1'],
      ['1', '1', '0']
    ]
  },
  XNOR: {
    label: 'XNOR Gate',
    short: 'XNOR',
    w: 94,
    h: 54,
    inputs: ['A', 'B'],
    outputs: ['Y'],
    ic: 'IC 74266',
    formula: 'Y = (A ⊕ B)′',
    desc: 'Equivalence gate: outputs HIGH (1) when both inputs are EQUAL.',
    truthRows: [
      ['0', '0', '1'],
      ['0', '1', '0'],
      ['1', '0', '0'],
      ['1', '1', '1']
    ]
  },
  FA: {
    label: '1-Bit Full Adder',
    short: 'FA',
    w: 92,
    h: 72,
    inputs: ['A', 'B', 'Cin'],
    outputs: ['SUM', 'Cout'],
    ic: 'IC 7483 Cell',
    formula: 'SUM = A⊕B⊕Cin',
    desc: 'Adds three 1-bit binary inputs (A, B, Cin) to produce SUM and Carry-Out.'
  },
  DFF: {
    label: 'D Flip-Flop',
    short: 'D-FF',
    w: 92,
    h: 68,
    inputs: ['D', 'CLK'],
    outputs: ['Q', 'Q̄'],
    ic: 'IC 7474',
    formula: 'Q(next) = D on ↑CLK',
    desc: 'Captures input D on the rising edge (0→1) of CLK and holds it in memory.'
  },
  JKFF: {
    label: 'JK Flip-Flop',
    short: 'JK-FF',
    w: 94,
    h: 76,
    inputs: ['J', 'CLK', 'K'],
    outputs: ['Q', 'Q̄'],
    ic: 'IC 7476',
    formula: 'J=K=1 → Toggle',
    desc: 'Universal flip-flop supporting Hold (00), Reset (01), Set (10), and Toggle (11).'
  },
  LED: {
    label: 'Status LED',
    short: 'LED',
    w: 64,
    h: 44,
    inputs: ['IN'],
    outputs: [],
    ic: 'Indicator',
    desc: 'Illuminates brightly when driven by a +5V HIGH (1) signal.'
  },
  SEVENSEG: {
    label: '7-Segment Display',
    short: '7-SEG',
    w: 98,
    h: 118,
    inputs: ['B0', 'B1', 'B2', 'B3'],
    outputs: [],
    ic: 'BCD/Hex LED',
    desc: 'Decodes 4-bit binary inputs (B3 B2 B1 B0) into hexadecimal digits 0–F.'
  }
};

/**
 * Helper to compute exact local pin coordinates for any component
 */
function getComponentPins(node) {
  const spec = COMPONENT_SPECS[node.type];
  if (!spec) return { inputs: [], outputs: [] };

  const inCount = spec.inputs.length;
  const outCount = spec.outputs.length;

  const inputs = spec.inputs.map((label, idx) => {
    const frac = (idx + 1) / (inCount + 1);
    return {
      index: idx,
      label,
      x: node.x - spec.w / 2,
      y: node.y - spec.h / 2 + spec.h * frac
    };
  });

  const outputs = spec.outputs.map((label, idx) => {
    const frac = (idx + 1) / (outCount + 1);
    return {
      index: idx,
      label,
      x: node.x + spec.w / 2,
      y: node.y - spec.h / 2 + spec.h * frac
    };
  });

  return { inputs, outputs };
}

/**
 * ============================================================================
 * 10 COMPLETE DIGITAL ELECTRONICS SYLLABUS EXPERIMENTS (UNITS 1 TO 5)
 * ============================================================================
 */
const SYLLABUS_EXPERIMENTS = [
  // --------------------------------------------------------------------------
  // UNIT 1 — LOGIC GATES & UNIVERSAL GATES
  // --------------------------------------------------------------------------
  {
    id: 'exp01',
    unit: 'Unit 1 — Logic Gates & Universal Gates',
    code: 'Exp 01',
    title: 'Exp 01: All Basic & Universal Gates',
    shortTitle: '01: All Logic Gates',
    aim: 'Verify the truth tables and Boolean behavior of all 7 fundamental and universal logic gates (AND, OR, NOT, NAND, NOR, XOR, XNOR) simultaneously.',
    application: 'Building blocks of every microprocessor ALU, memory decoder, and digital control circuit.',
    icRef: 'IC 7408 (AND), IC 7432 (OR), IC 7404 (NOT), IC 7400 (NAND), IC 7402 (NOR), IC 7486 (XOR)',
    booleanEqs: [
      'AND = A · B',
      'OR = A + B',
      'NOT = Ā',
      'NAND = (A · B)′',
      'NOR = (A + B)′',
      'XOR = A ⊕ B'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 'swA', type: 'SWITCH', label: 'A', x: 110, y: 185, state: 1 },
        { id: 'swB', type: 'SWITCH', label: 'B', x: 110, y: 315, state: 0 },

        { id: 'gAND', type: 'AND', label: 'AND', x: 310, y: 75 },
        { id: 'gOR', type: 'OR', label: 'OR', x: 310, y: 145 },
        { id: 'gNOT', type: 'NOT', label: 'NOT A', x: 310, y: 215 },
        { id: 'gNAND', type: 'NAND', label: 'NAND', x: 310, y: 285 },
        { id: 'gNOR', type: 'NOR', label: 'NOR', x: 310, y: 355 },
        { id: 'gXOR', type: 'XOR', label: 'XOR', x: 310, y: 425 },
        { id: 'gXNOR', type: 'XNOR', label: 'XNOR', x: 310, y: 495 },

        { id: 'lAND', type: 'LED', label: 'AND', color: '#10B981', x: 475, y: 75 },
        { id: 'lOR', type: 'LED', label: 'OR', color: '#38BDF8', x: 475, y: 145 },
        { id: 'lNOT', type: 'LED', label: 'NOT A', color: '#F59E0B', x: 475, y: 215 },
        { id: 'lNAND', type: 'LED', label: 'NAND', color: '#10B981', x: 475, y: 285 },
        { id: 'lNOR', type: 'LED', label: 'NOR', color: '#38BDF8', x: 475, y: 355 },
        { id: 'lXOR', type: 'LED', label: 'XOR', color: '#EF4444', x: 475, y: 425 },
        { id: 'lXNOR', type: 'LED', label: 'XNOR', color: '#10B981', x: 475, y: 495 }
      ],
      wires: [
        { id: 'w1', from: 'swA', fromPin: 0, to: 'gAND', toPin: 0 },
        { id: 'w2', from: 'swB', fromPin: 0, to: 'gAND', toPin: 1 },
        { id: 'w3', from: 'swA', fromPin: 0, to: 'gOR', toPin: 0 },
        { id: 'w4', from: 'swB', fromPin: 0, to: 'gOR', toPin: 1 },
        { id: 'w5', from: 'swA', fromPin: 0, to: 'gNOT', toPin: 0 },
        { id: 'w6', from: 'swA', fromPin: 0, to: 'gNAND', toPin: 0 },
        { id: 'w7', from: 'swB', fromPin: 0, to: 'gNAND', toPin: 1 },
        { id: 'w8', from: 'swA', fromPin: 0, to: 'gNOR', toPin: 0 },
        { id: 'w9', from: 'swB', fromPin: 0, to: 'gNOR', toPin: 1 },
        { id: 'w10', from: 'swA', fromPin: 0, to: 'gXOR', toPin: 0 },
        { id: 'w11', from: 'swB', fromPin: 0, to: 'gXOR', toPin: 1 },
        { id: 'w12', from: 'swA', fromPin: 0, to: 'gXNOR', toPin: 0 },
        { id: 'w13', from: 'swB', fromPin: 0, to: 'gXNOR', toPin: 1 },

        { id: 'w14', from: 'gAND', fromPin: 0, to: 'lAND', toPin: 0 },
        { id: 'w15', from: 'gOR', fromPin: 0, to: 'lOR', toPin: 0 },
        { id: 'w16', from: 'gNOT', fromPin: 0, to: 'lNOT', toPin: 0 },
        { id: 'w17', from: 'gNAND', fromPin: 0, to: 'lNAND', toPin: 0 },
        { id: 'w18', from: 'gNOR', fromPin: 0, to: 'lNOR', toPin: 0 },
        { id: 'w19', from: 'gXOR', fromPin: 0, to: 'lXOR', toPin: 0 },
        { id: 'w20', from: 'gXNOR', fromPin: 0, to: 'lXNOR', toPin: 0 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const a = nodesMap.swA?.outputs?.[0] ?? 0;
      const b = nodesMap.swB?.outputs?.[0] ?? 0;
      return {
        steps: [
          `Step 1: Input Switch A = ${a}, Input Switch B = ${b}.`,
          `Step 2: Basic Gates → AND = ${a & b}, OR = ${a | b}, NOT(A) = ${a ? 0 : 1}.`,
          `Step 3: Universal & Exclusive → NAND = ${(a & b) ? 0 : 1}, NOR = ${(a | b) ? 0 : 1}, XOR = ${a ^ b}, XNOR = ${(a ^ b) ? 0 : 1}.`
        ],
        headers: ['A', 'B', 'AND', 'OR', 'NOT A', 'NAND', 'NOR', 'XOR', 'XNOR'],
        rows: [
          ['0', '0', '0', '0', '1', '1', '1', '0', '1'],
          ['0', '1', '0', '1', '1', '1', '0', '1', '0'],
          ['1', '0', '0', '1', '0', '1', '0', '1', '0'],
          ['1', '1', '1', '1', '0', '0', '0', '0', '1']
        ],
        activeRowIndex: a * 2 + b
      };
    }
  },
  {
    id: 'exp02',
    unit: 'Unit 1 — Logic Gates & Universal Gates',
    code: 'Exp 02',
    title: 'Exp 02: Universal Gate Realization (XOR using 4 NANDs)',
    shortTitle: '02: XOR via 4 NANDs',
    aim: 'Construct an Exclusive-OR (XOR) gate using only four 2-input NAND gates (a single IC 7400 quad-NAND chip).',
    application: 'IC manufacturing cost reduction—standardizing entire logic arrays using only NAND cells.',
    icRef: 'Single IC 7400 (Quad 2-Input NAND Gate)',
    booleanEqs: [
      'N1 = (A · B)′',
      'N2 = (A · N1)′',
      'N3 = (B · N1)′',
      'Y = (N2 · N3)′ = A ⊕ B'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 'swA', type: 'SWITCH', label: 'A', x: 95, y: 175, state: 1 },
        { id: 'swB', type: 'SWITCH', label: 'B', x: 95, y: 315, state: 0 },
        { id: 'n1', type: 'NAND', label: 'N1', x: 235, y: 245 },
        { id: 'n2', type: 'NAND', label: 'N2', x: 375, y: 165 },
        { id: 'n3', type: 'NAND', label: 'N3', x: 375, y: 325 },
        { id: 'n4', type: 'NAND', label: 'N4 (XOR)', x: 515, y: 245 },
        { id: 'ledY', type: 'LED', label: 'Y = A⊕B', color: '#10B981', x: 645, y: 245 }
      ],
      wires: [
        { id: 'w1', from: 'swA', fromPin: 0, to: 'n1', toPin: 0 },
        { id: 'w2', from: 'swB', fromPin: 0, to: 'n1', toPin: 1 },
        { id: 'w3', from: 'swA', fromPin: 0, to: 'n2', toPin: 0 },
        { id: 'w4', from: 'n1', fromPin: 0, to: 'n2', toPin: 1 },
        { id: 'w5', from: 'n1', fromPin: 0, to: 'n3', toPin: 0 },
        { id: 'w6', from: 'swB', fromPin: 0, to: 'n3', toPin: 1 },
        { id: 'w7', from: 'n2', fromPin: 0, to: 'n4', toPin: 0 },
        { id: 'w8', from: 'n3', fromPin: 0, to: 'n4', toPin: 1 },
        { id: 'w9', from: 'n4', fromPin: 0, to: 'ledY', toPin: 0 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const a = nodesMap.swA?.outputs?.[0] ?? 0;
      const b = nodesMap.swB?.outputs?.[0] ?? 0;
      const n1 = nodesMap.n1?.outputs?.[0] ?? 1;
      const n2 = nodesMap.n2?.outputs?.[0] ?? 1;
      const n3 = nodesMap.n3?.outputs?.[0] ?? 1;
      const y = nodesMap.n4?.outputs?.[0] ?? 0;
      return {
        steps: [
          `Step 1: Inputs A = ${a}, B = ${b} enter first gate N1 → N1 = NAND(${a},${b}) = ${n1}.`,
          `Step 2: Intermediate gates compute N2 = NAND(A=${a}, N1=${n1}) = ${n2} and N3 = NAND(N1=${n1}, B=${b}) = ${n3}.`,
          `Step 3: Output gate N4 = NAND(${n2}, ${n3}) = ${y}, matching A ⊕ B = ${a ^ b}.`
        ],
        headers: ['A', 'B', 'N1', 'N2', 'N3', 'Y (A⊕B)'],
        rows: [
          ['0', '0', '1', '1', '1', '0'],
          ['0', '1', '1', '1', '0', '1'],
          ['1', '0', '1', '0', '1', '1'],
          ['1', '1', '0', '1', '1', '0']
        ],
        activeRowIndex: a * 2 + b
      };
    }
  },

  // --------------------------------------------------------------------------
  // UNIT 2 — ARITHMETIC & COMPARATOR CIRCUITS
  // --------------------------------------------------------------------------
  {
    id: 'exp03',
    unit: 'Unit 2 — Arithmetic & Comparator Circuits',
    code: 'Exp 03',
    title: 'Exp 03: Half Adder & Full Adder Circuit',
    shortTitle: '03: Full Adder',
    aim: 'Design and verify a 1-Bit Full Adder using two XOR gates, two AND gates, and one OR gate to compute SUM and Carry-Out.',
    application: 'Core arithmetic unit inside CPUs, DSPs, and multi-bit ripple-carry adders.',
    icRef: 'IC 7486 (XOR) + IC 7408 (AND) + IC 7432 (OR)',
    booleanEqs: [
      'P = A ⊕ B',
      'SUM = P ⊕ Cin = A ⊕ B ⊕ Cin',
      'Cout = (A · B) + (Cin · (A ⊕ B))'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 'swA', type: 'SWITCH', label: 'A', x: 95, y: 135, state: 1 },
        { id: 'swB', type: 'SWITCH', label: 'B', x: 95, y: 245, state: 1 },
        { id: 'swC', type: 'SWITCH', label: 'Cin', x: 95, y: 365, state: 0 },

        { id: 'xor1', type: 'XOR', label: 'XOR1', x: 255, y: 170 },
        { id: 'and1', type: 'AND', label: 'AND1', x: 255, y: 295 },
        { id: 'xor2', type: 'XOR', label: 'XOR2', x: 425, y: 150 },
        { id: 'and2', type: 'AND', label: 'AND2', x: 425, y: 265 },
        { id: 'or1', type: 'OR', label: 'OR1', x: 565, y: 310 },

        { id: 'ledSum', type: 'LED', label: 'SUM', color: '#10B981', x: 685, y: 150 },
        { id: 'ledCout', type: 'LED', label: 'CARRY', color: '#EF4444', x: 685, y: 310 }
      ],
      wires: [
        { id: 'w1', from: 'swA', fromPin: 0, to: 'xor1', toPin: 0 },
        { id: 'w2', from: 'swB', fromPin: 0, to: 'xor1', toPin: 1 },
        { id: 'w3', from: 'swA', fromPin: 0, to: 'and1', toPin: 0 },
        { id: 'w4', from: 'swB', fromPin: 0, to: 'and1', toPin: 1 },
        { id: 'w5', from: 'xor1', fromPin: 0, to: 'xor2', toPin: 0 },
        { id: 'w6', from: 'swC', fromPin: 0, to: 'xor2', toPin: 1 },
        { id: 'w7', from: 'xor1', fromPin: 0, to: 'and2', toPin: 0 },
        { id: 'w8', from: 'swC', fromPin: 0, to: 'and2', toPin: 1 },
        { id: 'w9', from: 'and2', fromPin: 0, to: 'or1', toPin: 0 },
        { id: 'w10', from: 'and1', fromPin: 0, to: 'or1', toPin: 1 },
        { id: 'w11', from: 'xor2', fromPin: 0, to: 'ledSum', toPin: 0 },
        { id: 'w12', from: 'or1', fromPin: 0, to: 'ledCout', toPin: 0 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const a = nodesMap.swA?.outputs?.[0] ?? 0;
      const b = nodesMap.swB?.outputs?.[0] ?? 0;
      const c = nodesMap.swC?.outputs?.[0] ?? 0;
      const p = a ^ b;
      const sum = p ^ c;
      const cout = (a & b) | (c & p);
      return {
        steps: [
          `Step 1: Switch A = ${a}, Switch B = ${b} → Half-Adder XOR1 outputs P = ${p}, AND1 outputs ${a & b}.`,
          `Step 2: Carry-In Cin = ${c} combines with P = ${p} → XOR2 produces SUM = ${sum}.`,
          `Step 3: AND2 (${c & p}) OR AND1 (${a & b}) → Final CARRY-OUT = ${cout} (Binary ${cout}${sum} = ${a + b + c}).`
        ],
        headers: ['A', 'B', 'Cin', 'SUM', 'Cout'],
        rows: [
          ['0', '0', '0', '0', '0'],
          ['0', '0', '1', '1', '0'],
          ['0', '1', '0', '1', '0'],
          ['0', '1', '1', '0', '1'],
          ['1', '0', '0', '1', '0'],
          ['1', '0', '1', '0', '1'],
          ['1', '1', '0', '0', '1'],
          ['1', '1', '1', '1', '1']
        ],
        activeRowIndex: a * 4 + b * 2 + c
      };
    }
  },
  {
    id: 'exp04',
    unit: 'Unit 2 — Arithmetic & Comparator Circuits',
    code: 'Exp 04',
    title: 'Exp 04: 4-Bit Parallel Binary Adder (IC 7483)',
    shortTitle: '04: 4-Bit Binary Adder',
    aim: 'Perform parallel 4-bit binary addition (A3A2A1A0 + B3B2B1B0) by cascading four Full Adder stages with ripple carry.',
    application: 'Integer arithmetic units and address offset calculators in 8-bit/32-bit processors.',
    icRef: 'IC 7483 (4-Bit Binary Full Adder with Fast Carry)',
    booleanEqs: [
      'S_i = A_i ⊕ B_i ⊕ C_i',
      'C_{i+1} = A_i·B_i + C_i·(A_i ⊕ B_i)',
      'Total = A + B (0 to 30)'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 'a0', type: 'SWITCH', label: 'A0 (1)', x: 85, y: 75, state: 1 },
        { id: 'b0', type: 'SWITCH', label: 'B0 (1)', x: 85, y: 130, state: 1 },
        { id: 'a1', type: 'SWITCH', label: 'A1 (2)', x: 85, y: 195, state: 1 },
        { id: 'b1', type: 'SWITCH', label: 'B1 (2)', x: 85, y: 250, state: 0 },
        { id: 'a2', type: 'SWITCH', label: 'A2 (4)', x: 85, y: 315, state: 0 },
        { id: 'b2', type: 'SWITCH', label: 'B2 (4)', x: 85, y: 370, state: 1 },
        { id: 'a3', type: 'SWITCH', label: 'A3 (8)', x: 85, y: 435, state: 0 },
        { id: 'b3', type: 'SWITCH', label: 'B3 (8)', x: 85, y: 490, state: 0 },

        { id: 'fa0', type: 'FA', label: 'FA0 (LSB)', x: 265, y: 105 },
        { id: 'fa1', type: 'FA', label: 'FA1', x: 265, y: 225 },
        { id: 'fa2', type: 'FA', label: 'FA2', x: 265, y: 345 },
        { id: 'fa3', type: 'FA', label: 'FA3 (MSB)', x: 265, y: 465 },

        { id: 'lS0', type: 'LED', label: 'S0', color: '#10B981', x: 455, y: 95 },
        { id: 'lS1', type: 'LED', label: 'S1', color: '#10B981', x: 455, y: 215 },
        { id: 'lS2', type: 'LED', label: 'S2', color: '#10B981', x: 455, y: 335 },
        { id: 'lS3', type: 'LED', label: 'S3', color: '#10B981', x: 455, y: 455 },
        { id: 'lC4', type: 'LED', label: 'Cout (16)', color: '#EF4444', x: 455, y: 525 },

        { id: 'seg', type: 'SEVENSEG', label: 'SUM HEX', x: 615, y: 275 }
      ],
      wires: [
        { id: 'w1', from: 'a0', fromPin: 0, to: 'fa0', toPin: 0 },
        { id: 'w2', from: 'b0', fromPin: 0, to: 'fa0', toPin: 1 },
        { id: 'w3', from: 'a1', fromPin: 0, to: 'fa1', toPin: 0 },
        { id: 'w4', from: 'b1', fromPin: 0, to: 'fa1', toPin: 1 },
        { id: 'w5', from: 'fa0', fromPin: 1, to: 'fa1', toPin: 2 },
        { id: 'w6', from: 'a2', fromPin: 0, to: 'fa2', toPin: 0 },
        { id: 'w7', from: 'b2', fromPin: 0, to: 'fa2', toPin: 1 },
        { id: 'w8', from: 'fa1', fromPin: 1, to: 'fa2', toPin: 2 },
        { id: 'w9', from: 'a3', fromPin: 0, to: 'fa3', toPin: 0 },
        { id: 'w10', from: 'b3', fromPin: 0, to: 'fa3', toPin: 1 },
        { id: 'w11', from: 'fa2', fromPin: 1, to: 'fa3', toPin: 2 },

        { id: 'w12', from: 'fa0', fromPin: 0, to: 'lS0', toPin: 0 },
        { id: 'w13', from: 'fa1', fromPin: 0, to: 'lS1', toPin: 0 },
        { id: 'w14', from: 'fa2', fromPin: 0, to: 'lS2', toPin: 0 },
        { id: 'w15', from: 'fa3', fromPin: 0, to: 'lS3', toPin: 0 },
        { id: 'w16', from: 'fa3', fromPin: 1, to: 'lC4', toPin: 0 },

        { id: 'w17', from: 'fa0', fromPin: 0, to: 'seg', toPin: 0 },
        { id: 'w18', from: 'fa1', fromPin: 0, to: 'seg', toPin: 1 },
        { id: 'w19', from: 'fa2', fromPin: 0, to: 'seg', toPin: 2 },
        { id: 'w20', from: 'fa3', fromPin: 0, to: 'seg', toPin: 3 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const valA =
        (nodesMap.a0?.outputs?.[0] ?? 0) +
        (nodesMap.a1?.outputs?.[0] ?? 0) * 2 +
        (nodesMap.a2?.outputs?.[0] ?? 0) * 4 +
        (nodesMap.a3?.outputs?.[0] ?? 0) * 8;
      const valB =
        (nodesMap.b0?.outputs?.[0] ?? 0) +
        (nodesMap.b1?.outputs?.[0] ?? 0) * 2 +
        (nodesMap.b2?.outputs?.[0] ?? 0) * 4 +
        (nodesMap.b3?.outputs?.[0] ?? 0) * 8;
      const total = valA + valB;
      const sBits = [
        nodesMap.fa0?.outputs?.[0] ?? 0,
        nodesMap.fa1?.outputs?.[0] ?? 0,
        nodesMap.fa2?.outputs?.[0] ?? 0,
        nodesMap.fa3?.outputs?.[0] ?? 0
      ];
      const cout = nodesMap.fa3?.outputs?.[1] ?? 0;

      return {
        steps: [
          `Step 1: Operand A = ${valA} (${valA.toString(2).padStart(4, '0')}_2), Operand B = ${valB} (${valB.toString(2).padStart(4, '0')}_2).`,
          `Step 2: Carries ripple from FA0 → FA1 → FA2 → FA3.`,
          `Step 3: Result = ${cout}${sBits[3]}${sBits[2]}${sBits[1]}${sBits[0]}_2 = ${total} (Decimal).`
        ],
        headers: ['Operand A', 'Operand B', 'Cout', 'S3 S2 S1 S0', 'Decimal Sum'],
        rows: [
          ['0011 (3)', '0101 (5)', '0', '1 0 0 0', '8'],
          ['0111 (7)', '0010 (2)', '0', '1 0 0 1', '9'],
          ['1010 (10)', '0101 (5)', '0', '1 1 1 1', '15'],
          ['1100 (12)', '0110 (6)', '1', '0 0 1 0', '18'],
          [
            `${valA.toString(2).padStart(4, '0')} (${valA})`,
            `${valB.toString(2).padStart(4, '0')} (${valB})`,
            `${cout}`,
            `${sBits[3]} ${sBits[2]} ${sBits[1]} ${sBits[0]}`,
            `${total} (LIVE)`
          ]
        ],
        activeRowIndex: 4
      };
    }
  },
  {
    id: 'exp05',
    unit: 'Unit 2 — Arithmetic & Comparator Circuits',
    code: 'Exp 05',
    title: 'Exp 05: 2-Bit Magnitude Comparator (IC 7485)',
    shortTitle: '05: 2-Bit Comparator',
    aim: 'Compare two 2-bit binary numbers A (A1A0) and B (B1B0) and activate the corresponding A > B, A = B, or A < B indicator LED.',
    application: 'Conditional branch units (`if A == B`, `if A > B`), sorting networks, and digital thermostat controllers.',
    icRef: 'IC 7485 (4-Bit Magnitude Comparator) / IC 74266 + IC 7408',
    booleanEqs: [
      '(A = B) = (A1 ⊙ B1) · (A0 ⊙ B0)',
      '(A > B) = A1·B1′ + (A1 ⊙ B1)·A0·B0′',
      '(A < B) = A1′·B1 + (A1 ⊙ B1)·A0′·B0'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 'a1', type: 'SWITCH', label: 'A1 (MSB)', x: 85, y: 110, state: 1 },
        { id: 'a0', type: 'SWITCH', label: 'A0 (LSB)', x: 85, y: 205, state: 0 },
        { id: 'b1', type: 'SWITCH', label: 'B1 (MSB)', x: 85, y: 310, state: 0 },
        { id: 'b0', type: 'SWITCH', label: 'B0 (LSB)', x: 85, y: 405, state: 1 },

        { id: 'eq1', type: 'XNOR', label: 'A1⊙B1', x: 245, y: 210 },
        { id: 'eq0', type: 'XNOR', label: 'A0⊙B0', x: 245, y: 310 },
        { id: 'notB1', type: 'NOT', label: 'B1′', x: 245, y: 110 },
        { id: 'notA1', type: 'NOT', label: 'A1′', x: 245, y: 410 },

        { id: 'andEq', type: 'AND', label: 'EQ', x: 425, y: 260 },
        { id: 'andGt1', type: 'AND', label: 'A1·B1′', x: 425, y: 135 },
        { id: 'andLt1', type: 'AND', label: 'A1′·B1', x: 425, y: 385 },

        { id: 'ledGt', type: 'LED', label: 'A > B', color: '#38BDF8', x: 605, y: 135 },
        { id: 'ledEq', type: 'LED', label: 'A = B', color: '#10B981', x: 605, y: 260 },
        { id: 'ledLt', type: 'LED', label: 'A < B', color: '#F59E0B', x: 605, y: 385 }
      ],
      wires: [
        { id: 'w1', from: 'a1', fromPin: 0, to: 'eq1', toPin: 0 },
        { id: 'w2', from: 'b1', fromPin: 0, to: 'eq1', toPin: 1 },
        { id: 'w3', from: 'a0', fromPin: 0, to: 'eq0', toPin: 0 },
        { id: 'w4', from: 'b0', fromPin: 0, to: 'eq0', toPin: 1 },
        { id: 'w5', from: 'b1', fromPin: 0, to: 'notB1', toPin: 0 },
        { id: 'w6', from: 'a1', fromPin: 0, to: 'notA1', toPin: 0 },

        { id: 'w7', from: 'eq1', fromPin: 0, to: 'andEq', toPin: 0 },
        { id: 'w8', from: 'eq0', fromPin: 0, to: 'andEq', toPin: 1 },

        { id: 'w9', from: 'a1', fromPin: 0, to: 'andGt1', toPin: 0 },
        { id: 'w10', from: 'notB1', fromPin: 0, to: 'andGt1', toPin: 1 },

        { id: 'w11', from: 'notA1', fromPin: 0, to: 'andLt1', toPin: 0 },
        { id: 'w12', from: 'b1', fromPin: 0, to: 'andLt1', toPin: 1 },

        { id: 'w13', from: 'andGt1', fromPin: 0, to: 'ledGt', toPin: 0 },
        { id: 'w14', from: 'andEq', fromPin: 0, to: 'ledEq', toPin: 0 },
        { id: 'w15', from: 'andLt1', fromPin: 0, to: 'ledLt', toPin: 0 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const a1 = nodesMap.a1?.outputs?.[0] ?? 0;
      const a0 = nodesMap.a0?.outputs?.[0] ?? 0;
      const b1 = nodesMap.b1?.outputs?.[0] ?? 0;
      const b0 = nodesMap.b0?.outputs?.[0] ?? 0;
      const numA = a1 * 2 + a0;
      const numB = b1 * 2 + b0;
      const eq = numA === numB ? 1 : 0;
      const gt = numA > numB ? 1 : 0;
      const lt = numA < numB ? 1 : 0;

      return {
        steps: [
          `Step 1: Number A = ${a1}${a0}_2 (${numA}), Number B = ${b1}${b0}_2 (${numB}).`,
          `Step 2: Bitwise XNOR checks equality: (A1⊙B1)=${a1 === b1 ? 1 : 0}, (A0⊙B0)=${a0 === b0 ? 1 : 0}.`,
          `Step 3: Comparison Result → (A > B) = ${gt}, (A = B) = ${eq}, (A < B) = ${lt}.`
        ],
        headers: ['A1 A0', 'B1 B0', 'A > B', 'A = B', 'A < B'],
        rows: [
          ['0 0 (0)', '0 0 (0)', '0', '1', '0'],
          ['0 1 (1)', '1 0 (2)', '0', '0', '1'],
          ['1 0 (2)', '0 1 (1)', '1', '0', '0'],
          ['1 1 (3)', '1 1 (3)', '0', '1', '0'],
          [`${a1} ${a0} (${numA})`, `${b1} ${b0} (${numB})`, `${gt}`, `${eq}`, `${lt}`]
        ],
        activeRowIndex: 4
      };
    }
  },

  // --------------------------------------------------------------------------
  // UNIT 3 — COMBINATIONAL MSI CIRCUITS
  // --------------------------------------------------------------------------
  {
    id: 'exp06',
    unit: 'Unit 3 — Combinational MSI Circuits',
    code: 'Exp 06',
    title: 'Exp 06: 4:1 Multiplexer (Data Selector — IC 74153)',
    shortTitle: '06: 4:1 Multiplexer',
    aim: 'Route one of four data lines (D0, D1, D2, D3) to a single output Y using 2-bit select lines (S1, S0).',
    application: 'Data bus routing, parallel-to-serial conversion, and Boolean function generation.',
    icRef: 'IC 74153 (Dual 4-to-1 Line Data Selector / Multiplexer)',
    booleanEqs: [
      'Y = S1′·S0′·D0 + S1′·S0·D1 + S1·S0′·D2 + S1·S0·D3'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 's1', type: 'SWITCH', label: 'S1 (MSB)', x: 85, y: 95, state: 1 },
        { id: 's0', type: 'SWITCH', label: 'S0 (LSB)', x: 85, y: 175, state: 0 },

        { id: 'd0', type: 'SWITCH', label: 'D0', x: 85, y: 265, state: 0 },
        { id: 'd1', type: 'SWITCH', label: 'D1', x: 85, y: 335, state: 0 },
        { id: 'd2', type: 'SWITCH', label: 'D2', x: 85, y: 405, state: 1 },
        { id: 'd3', type: 'SWITCH', label: 'D3', x: 85, y: 475, state: 0 },

        { id: 'notS1', type: 'NOT', label: 'S1′', x: 225, y: 95 },
        { id: 'notS0', type: 'NOT', label: 'S0′', x: 225, y: 175 },

        { id: 'm0', type: 'AND', label: 'S1′·S0′', x: 365, y: 110 },
        { id: 'm1', type: 'AND', label: 'S1′·S0', x: 365, y: 185 },
        { id: 'm2', type: 'AND', label: 'S1·S0′', x: 365, y: 260 },
        { id: 'm3', type: 'AND', label: 'S1·S0', x: 365, y: 335 },

        { id: 'g0', type: 'AND', label: 'm0·D0', x: 505, y: 145 },
        { id: 'g1', type: 'AND', label: 'm1·D1', x: 505, y: 225 },
        { id: 'g2', type: 'AND', label: 'm2·D2', x: 505, y: 305 },
        { id: 'g3', type: 'AND', label: 'm3·D3', x: 505, y: 385 },

        { id: 'orTop', type: 'OR', label: 'OR1', x: 635, y: 185 },
        { id: 'orBot', type: 'OR', label: 'OR2', x: 635, y: 345 },
        { id: 'orOut', type: 'OR', label: 'OUT Y', x: 750, y: 265 },

        { id: 'ledY', type: 'LED', label: 'Y', color: '#10B981', x: 855, y: 265 }
      ],
      wires: [
        { id: 'w1', from: 's1', fromPin: 0, to: 'notS1', toPin: 0 },
        { id: 'w2', from: 's0', fromPin: 0, to: 'notS0', toPin: 0 },

        { id: 'w3', from: 'notS1', fromPin: 0, to: 'm0', toPin: 0 },
        { id: 'w4', from: 'notS0', fromPin: 0, to: 'm0', toPin: 1 },

        { id: 'w5', from: 'notS1', fromPin: 0, to: 'm1', toPin: 0 },
        { id: 'w6', from: 's0', fromPin: 0, to: 'm1', toPin: 1 },

        { id: 'w7', from: 's1', fromPin: 0, to: 'm2', toPin: 0 },
        { id: 'w8', from: 'notS0', fromPin: 0, to: 'm2', toPin: 1 },

        { id: 'w9', from: 's1', fromPin: 0, to: 'm3', toPin: 0 },
        { id: 'w10', from: 's0', fromPin: 0, to: 'm3', toPin: 1 },

        { id: 'w11', from: 'm0', fromPin: 0, to: 'g0', toPin: 0 },
        { id: 'w12', from: 'd0', fromPin: 0, to: 'g0', toPin: 1 },

        { id: 'w13', from: 'm1', fromPin: 0, to: 'g1', toPin: 0 },
        { id: 'w14', from: 'd1', fromPin: 0, to: 'g1', toPin: 1 },

        { id: 'w15', from: 'm2', fromPin: 0, to: 'g2', toPin: 0 },
        { id: 'w16', from: 'd2', fromPin: 0, to: 'g2', toPin: 1 },

        { id: 'w17', from: 'm3', fromPin: 0, to: 'g3', toPin: 0 },
        { id: 'w18', from: 'd3', fromPin: 0, to: 'g3', toPin: 1 },

        { id: 'w19', from: 'g0', fromPin: 0, to: 'orTop', toPin: 0 },
        { id: 'w20', from: 'g1', fromPin: 0, to: 'orTop', toPin: 1 },

        { id: 'w21', from: 'g2', fromPin: 0, to: 'orBot', toPin: 0 },
        { id: 'w22', from: 'g3', fromPin: 0, to: 'orBot', toPin: 1 },

        { id: 'w23', from: 'orTop', fromPin: 0, to: 'orOut', toPin: 0 },
        { id: 'w24', from: 'orBot', fromPin: 0, to: 'orOut', toPin: 1 },

        { id: 'w25', from: 'orOut', fromPin: 0, to: 'ledY', toPin: 0 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const s1 = nodesMap.s1?.outputs?.[0] ?? 0;
      const s0 = nodesMap.s0?.outputs?.[0] ?? 0;
      const sel = s1 * 2 + s0;
      const dVals = [
        nodesMap.d0?.outputs?.[0] ?? 0,
        nodesMap.d1?.outputs?.[0] ?? 0,
        nodesMap.d2?.outputs?.[0] ?? 0,
        nodesMap.d3?.outputs?.[0] ?? 0
      ];
      const y = dVals[sel];
      return {
        steps: [
          `Step 1: Select lines S1 = ${s1}, S0 = ${s0} → Binary Channel ${sel} (D${sel}) is selected.`,
          `Step 2: Minterm decoder enables gate g${sel} while blocking the other 3 channels.`,
          `Step 3: Input D${sel} = ${dVals[sel]} passes straight through to Output Y = ${y}.`
        ],
        headers: ['S1', 'S0', 'Selected Channel', 'Output Y'],
        rows: [
          ['0', '0', 'D0', `D0 (${dVals[0]})`],
          ['0', '1', 'D1', `D1 (${dVals[1]})`],
          ['1', '0', 'D2', `D2 (${dVals[2]})`],
          ['1', '1', 'D3', `D3 (${dVals[3]})`]
        ],
        activeRowIndex: sel
      };
    }
  },
  {
    id: 'exp07',
    unit: 'Unit 3 — Combinational MSI Circuits',
    code: 'Exp 07',
    title: 'Exp 07: BCD to 7-Segment Decoder (IC 7447)',
    shortTitle: '07: BCD to 7-Segment',
    aim: 'Convert a 4-bit Binary-Coded Decimal (BCD) input (B3 B2 B1 B0) into illuminated 7-segment display digits (0–9 / A–F).',
    application: 'Digital clocks, multimeters, calculators, elevator floor indicators, and instrument panels.',
    icRef: 'IC 7447 (BCD-to-7-Segment Decoder/Driver)',
    booleanEqs: [
      'Digit = 8·B3 + 4·B2 + 2·B1 + 1·B0',
      'Segments (a..g) lit per hex lookup'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 'b0', type: 'SWITCH', label: 'B0 (1)', x: 115, y: 120, state: 1 },
        { id: 'b1', type: 'SWITCH', label: 'B1 (2)', x: 115, y: 205, state: 0 },
        { id: 'b2', type: 'SWITCH', label: 'B2 (4)', x: 115, y: 290, state: 1 },
        { id: 'b3', type: 'SWITCH', label: 'B3 (8)', x: 115, y: 375, state: 0 },

        { id: 'l0', type: 'LED', label: 'BIT 0', color: '#38BDF8', x: 280, y: 120 },
        { id: 'l1', type: 'LED', label: 'BIT 1', color: '#38BDF8', x: 280, y: 205 },
        { id: 'l2', type: 'LED', label: 'BIT 2', color: '#38BDF8', x: 280, y: 290 },
        { id: 'l3', type: 'LED', label: 'BIT 3', color: '#38BDF8', x: 280, y: 375 },

        { id: 'seg', type: 'SEVENSEG', label: 'IC 7447 DISPLAY', x: 475, y: 248 }
      ],
      wires: [
        { id: 'w1', from: 'b0', fromPin: 0, to: 'l0', toPin: 0 },
        { id: 'w2', from: 'b1', fromPin: 0, to: 'l1', toPin: 0 },
        { id: 'w3', from: 'b2', fromPin: 0, to: 'l2', toPin: 0 },
        { id: 'w4', from: 'b3', fromPin: 0, to: 'l3', toPin: 0 },

        { id: 'w5', from: 'b0', fromPin: 0, to: 'seg', toPin: 0 },
        { id: 'w6', from: 'b1', fromPin: 0, to: 'seg', toPin: 1 },
        { id: 'w7', from: 'b2', fromPin: 0, to: 'seg', toPin: 2 },
        { id: 'w8', from: 'b3', fromPin: 0, to: 'seg', toPin: 3 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const b0 = nodesMap.b0?.outputs?.[0] ?? 0;
      const b1 = nodesMap.b1?.outputs?.[0] ?? 0;
      const b2 = nodesMap.b2?.outputs?.[0] ?? 0;
      const b3 = nodesMap.b3?.outputs?.[0] ?? 0;
      const val = b3 * 8 + b2 * 4 + b1 * 2 + b0;
      const hex = val.toString(16).toUpperCase();
      return {
        steps: [
          `Step 1: Binary Switches B3 B2 B1 B0 = ${b3}${b2}${b1}${b0}_2.`,
          `Step 2: Weighted sum = 8(${b3}) + 4(${b2}) + 2(${b1}) + 1(${b0}) = ${val}.`,
          `Step 3: 7-Segment Decoder illuminates character "${hex}".`
        ],
        headers: ['B3', 'B2', 'B1', 'B0', 'Digit'],
        rows: [
          ['0', '0', '0', '0', '0'],
          ['0', '0', '0', '1', '1'],
          ['0', '0', '1', '0', '2'],
          ['0', '0', '1', '1', '3'],
          ['0', '1', '0', '0', '4'],
          ['0', '1', '0', '1', '5'],
          ['0', '1', '1', '0', '6'],
          ['0', '1', '1', '1', '7'],
          ['1', '0', '0', '0', '8'],
          ['1', '0', '0', '1', '9']
        ],
        activeRowIndex: val <= 9 ? val : -1
      };
    }
  },

  // --------------------------------------------------------------------------
  // UNIT 4 — SEQUENTIAL LATCHES & FLIP-FLOPS
  // --------------------------------------------------------------------------
  {
    id: 'exp08',
    unit: 'Unit 4 — Sequential Latches & Flip-Flops',
    code: 'Exp 08',
    title: 'Exp 08: Clocked D & JK Flip-Flop Memory Lab',
    shortTitle: '08: D & JK Flip-Flops',
    aim: 'Observe edge-triggered sequential memory storage in D Flip-Flops (IC 7474) and JK Flip-Flops (IC 7476) on rising clock pulses.',
    application: 'CPU registers, SRAM cells, frequency dividers, and synchronous state machines.',
    icRef: 'IC 7474 (Dual Positive-Edge D-FF) + IC 7476 (JK-FF)',
    booleanEqs: [
      'D-FF: Q(t+1) = D on ↑CLK',
      'JK-FF: Q(t+1) = J·Q′ + K′·Q on ↑CLK'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 'swD', type: 'SWITCH', label: 'D / J', x: 105, y: 120, state: 1 },
        { id: 'clk', type: 'CLOCK', label: 'CLK', x: 105, y: 245 },
        { id: 'swK', type: 'SWITCH', label: 'K', x: 105, y: 370, state: 1 },

        { id: 'dff', type: 'DFF', label: 'D-FF 7474', x: 315, y: 155 },
        { id: 'jkff', type: 'JKFF', label: 'JK-FF 7476', x: 315, y: 335 },

        { id: 'lDq', type: 'LED', label: 'D-Q', color: '#10B981', x: 505, y: 130 },
        { id: 'lDqb', type: 'LED', label: 'D-Q̄', color: '#64748B', x: 505, y: 185 },
        { id: 'lJq', type: 'LED', label: 'JK-Q', color: '#38BDF8', x: 505, y: 310 },
        { id: 'lJqb', type: 'LED', label: 'JK-Q̄', color: '#64748B', x: 505, y: 365 }
      ],
      wires: [
        { id: 'w1', from: 'swD', fromPin: 0, to: 'dff', toPin: 0 },
        { id: 'w2', from: 'clk', fromPin: 0, to: 'dff', toPin: 1 },
        { id: 'w3', from: 'swD', fromPin: 0, to: 'jkff', toPin: 0 },
        { id: 'w4', from: 'clk', fromPin: 0, to: 'jkff', toPin: 1 },
        { id: 'w5', from: 'swK', fromPin: 0, to: 'jkff', toPin: 2 },

        { id: 'w6', from: 'dff', fromPin: 0, to: 'lDq', toPin: 0 },
        { id: 'w7', from: 'dff', fromPin: 1, to: 'lDqb', toPin: 0 },
        { id: 'w8', from: 'jkff', fromPin: 0, to: 'lJq', toPin: 0 },
        { id: 'w9', from: 'jkff', fromPin: 1, to: 'lJqb', toPin: 0 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const j = nodesMap.swD?.outputs?.[0] ?? 0;
      const k = nodesMap.swK?.outputs?.[0] ?? 0;
      const dq = nodesMap.dff?.outputs?.[0] ?? 0;
      const jq = nodesMap.jkff?.outputs?.[0] ?? 0;
      const modeName =
        j === 0 && k === 0
          ? 'HOLD (No Change)'
          : j === 0 && k === 1
            ? 'RESET (Q → 0)'
            : j === 1 && k === 0
              ? 'SET (Q → 1)'
              : 'TOGGLE (Q → Q̄)';
      return {
        steps: [
          `Step 1: Data/J = ${j}, K = ${k} → JK Flip-Flop is in ${modeName} mode.`,
          `Step 2: On every rising clock edge (↑ CLK), D-FF latches D = ${j} (current Q = ${dq}).`,
          `Step 3: JK-FF updates to Q = ${jq}, Q̄ = ${jq ? 0 : 1}. Try Single-Step (STEP) to watch edge capture!`
        ],
        headers: ['CLK', 'J', 'K', 'JK Mode', 'Next Q'],
        rows: [
          ['↑', '0', '0', 'Hold', 'Q (Unchanged)'],
          ['↑', '0', '1', 'Reset', '0'],
          ['↑', '1', '0', 'Set', '1'],
          ['↑', '1', '1', 'Toggle', 'Q̄ (Inverted)']
        ],
        activeRowIndex: j * 2 + k
      };
    }
  },

  // --------------------------------------------------------------------------
  // UNIT 5 — COUNTERS, SHIFT REGISTERS & APPLICATIONS
  // --------------------------------------------------------------------------
  {
    id: 'exp09',
    unit: 'Unit 5 — Counters, Shift Registers & Applications',
    code: 'Exp 09',
    title: 'Exp 09: 4-Bit Asynchronous Ripple Counter (0–F)',
    shortTitle: '09: 4-Bit Ripple Counter',
    aim: 'Chain four toggle-configured flip-flops to build a MOD-16 binary counter (0000 to 1111) with live 7-Segment Hex readout.',
    application: 'Frequency dividers, digital timers, program counters, and event counters.',
    icRef: 'IC 7493 (4-Bit Binary Ripple Counter) / Dual IC 7474',
    booleanEqs: [
      'Q0 toggles on ↑CLK (f / 2)',
      'Q1 toggles on ↑Q0̄ (f / 4)',
      'Q2 toggles on ↑Q1̄ (f / 8)',
      'Q3 toggles on ↑Q2̄ (f / 16)'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 'clk', type: 'CLOCK', label: 'CLK', x: 80, y: 245 },

        { id: 'ff0', type: 'DFF', label: 'FF0 (÷2)', x: 215, y: 185 },
        { id: 'ff1', type: 'DFF', label: 'FF1 (÷4)', x: 350, y: 225 },
        { id: 'ff2', type: 'DFF', label: 'FF2 (÷8)', x: 485, y: 265 },
        { id: 'ff3', type: 'DFF', label: 'FF3 (÷16)', x: 620, y: 305 },

        { id: 'l0', type: 'LED', label: 'Q0 (1)', color: '#10B981', x: 215, y: 75 },
        { id: 'l1', type: 'LED', label: 'Q1 (2)', color: '#10B981', x: 350, y: 75 },
        { id: 'l2', type: 'LED', label: 'Q2 (4)', color: '#10B981', x: 485, y: 75 },
        { id: 'l3', type: 'LED', label: 'Q3 (8)', color: '#10B981', x: 620, y: 75 },

        { id: 'seg', type: 'SEVENSEG', label: 'COUNT (0-F)', x: 775, y: 215 }
      ],
      wires: [
        // Toggle feedback Q̄ -> D on each D-FF
        { id: 'w1', from: 'ff0', fromPin: 1, to: 'ff0', toPin: 0 },
        { id: 'w2', from: 'ff1', fromPin: 1, to: 'ff1', toPin: 0 },
        { id: 'w3', from: 'ff2', fromPin: 1, to: 'ff2', toPin: 0 },
        { id: 'w4', from: 'ff3', fromPin: 1, to: 'ff3', toPin: 0 },

        // Ripple clock chain CLK -> FF0, Q0̄ -> FF1, Q1̄ -> FF2, Q2̄ -> FF3
        { id: 'w5', from: 'clk', fromPin: 0, to: 'ff0', toPin: 1 },
        { id: 'w6', from: 'ff0', fromPin: 1, to: 'ff1', toPin: 1 },
        { id: 'w7', from: 'ff1', fromPin: 1, to: 'ff2', toPin: 1 },
        { id: 'w8', from: 'ff2', fromPin: 1, to: 'ff3', toPin: 1 },

        // Monitor LEDs
        { id: 'w9', from: 'ff0', fromPin: 0, to: 'l0', toPin: 0 },
        { id: 'w10', from: 'ff1', fromPin: 0, to: 'l1', toPin: 0 },
        { id: 'w11', from: 'ff2', fromPin: 0, to: 'l2', toPin: 0 },
        { id: 'w12', from: 'ff3', fromPin: 0, to: 'l3', toPin: 0 },

        // 7-Segment Display
        { id: 'w13', from: 'ff0', fromPin: 0, to: 'seg', toPin: 0 },
        { id: 'w14', from: 'ff1', fromPin: 0, to: 'seg', toPin: 1 },
        { id: 'w15', from: 'ff2', fromPin: 0, to: 'seg', toPin: 2 },
        { id: 'w16', from: 'ff3', fromPin: 0, to: 'seg', toPin: 3 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const q0 = nodesMap.ff0?.outputs?.[0] ?? 0;
      const q1 = nodesMap.ff1?.outputs?.[0] ?? 0;
      const q2 = nodesMap.ff2?.outputs?.[0] ?? 0;
      const q3 = nodesMap.ff3?.outputs?.[0] ?? 0;
      const count = q3 * 8 + q2 * 4 + q1 * 2 + q0;
      const hex = count.toString(16).toUpperCase();
      return {
        steps: [
          `Step 1: Each D-FF feeds Q̄ back to D, dividing the input clock frequency by 2.`,
          `Step 2: Current Binary Count Q3 Q2 Q1 Q0 = ${q3}${q2}${q1}${q0}_2.`,
          `Step 3: Decimal Count = ${count} (Hex "${hex}") displayed on the 7-Segment LED.`
        ],
        headers: ['Count', 'Q3 (8)', 'Q2 (4)', 'Q1 (2)', 'Q0 (1)', 'Hex'],
        rows: Array.from({ length: 16 }, (_, idx) => [
          String(idx),
          String((idx >> 3) & 1),
          String((idx >> 2) & 1),
          String((idx >> 1) & 1),
          String(idx & 1),
          idx.toString(16).toUpperCase()
        ]),
        activeRowIndex: count
      };
    }
  },
  {
    id: 'exp10',
    unit: 'Unit 5 — Counters, Shift Registers & Applications',
    code: 'Exp 10',
    title: 'Exp 10: 4-Bit SIPO Shift Register & Signal Sequencer',
    shortTitle: '10: 4-Bit Shift Register',
    aim: 'Shift serial data bits across 4 D-Flip-Flop stages on each clock pulse and decode stage states into a 3-way Traffic Signal.',
    application: 'Serial-to-parallel UART/SPI receivers, LED chasers, and traffic light state controllers.',
    icRef: 'IC 74164 (8-Bit Serial-In Parallel-Out Shift Register)',
    booleanEqs: [
      'Q0(t+1) = DATA_IN',
      'Q1(t+1) = Q0(t), Q2(t+1) = Q1(t), Q3(t+1) = Q2(t)'
    ],
    buildCircuit: () => ({
      nodes: [
        { id: 'swData', type: 'SWITCH', label: 'DATA IN', x: 85, y: 145, state: 1 },
        { id: 'clk', type: 'CLOCK', label: 'CLK', x: 85, y: 265 },

        { id: 'sr0', type: 'DFF', label: 'STAGE 0', x: 225, y: 185 },
        { id: 'sr1', type: 'DFF', label: 'STAGE 1', x: 365, y: 185 },
        { id: 'sr2', type: 'DFF', label: 'STAGE 2', x: 505, y: 185 },
        { id: 'sr3', type: 'DFF', label: 'STAGE 3', x: 645, y: 185 },

        { id: 'l0', type: 'LED', label: 'Q0', color: '#38BDF8', x: 225, y: 75 },
        { id: 'l1', type: 'LED', label: 'Q1', color: '#38BDF8', x: 365, y: 75 },
        { id: 'l2', type: 'LED', label: 'Q2', color: '#38BDF8', x: 505, y: 75 },
        { id: 'l3', type: 'LED', label: 'Q3', color: '#38BDF8', x: 645, y: 75 },

        // Traffic Signal Lights driven by shift stages
        { id: 'sigRed', type: 'LED', label: 'STOP (RED)', color: '#EF4444', x: 305, y: 345 },
        { id: 'sigYel', type: 'LED', label: 'WAIT (YEL)', color: '#F59E0B', x: 435, y: 345 },
        { id: 'sigGrn', type: 'LED', label: 'GO (GRN)', color: '#10B981', x: 565, y: 345 }
      ],
      wires: [
        { id: 'w1', from: 'swData', fromPin: 0, to: 'sr0', toPin: 0 },
        { id: 'w2', from: 'sr0', fromPin: 0, to: 'sr1', toPin: 0 },
        { id: 'w3', from: 'sr1', fromPin: 0, to: 'sr2', toPin: 0 },
        { id: 'w4', from: 'sr2', fromPin: 0, to: 'sr3', toPin: 0 },

        { id: 'w5', from: 'clk', fromPin: 0, to: 'sr0', toPin: 1 },
        { id: 'w6', from: 'clk', fromPin: 0, to: 'sr1', toPin: 1 },
        { id: 'w7', from: 'clk', fromPin: 0, to: 'sr2', toPin: 1 },
        { id: 'w8', from: 'clk', fromPin: 0, to: 'sr3', toPin: 1 },

        { id: 'w9', from: 'sr0', fromPin: 0, to: 'l0', toPin: 0 },
        { id: 'w10', from: 'sr1', fromPin: 0, to: 'l1', toPin: 0 },
        { id: 'w11', from: 'sr2', fromPin: 0, to: 'l2', toPin: 0 },
        { id: 'w12', from: 'sr3', fromPin: 0, to: 'l3', toPin: 0 },

        { id: 'w13', from: 'sr0', fromPin: 0, to: 'sigRed', toPin: 0 },
        { id: 'w14', from: 'sr1', fromPin: 0, to: 'sigYel', toPin: 0 },
        { id: 'w15', from: 'sr2', fromPin: 0, to: 'sigGrn', toPin: 0 }
      ]
    }),
    getLiveAnalysis: (nodesMap) => {
      const din = nodesMap.swData?.outputs?.[0] ?? 0;
      const q0 = nodesMap.sr0?.outputs?.[0] ?? 0;
      const q1 = nodesMap.sr1?.outputs?.[0] ?? 0;
      const q2 = nodesMap.sr2?.outputs?.[0] ?? 0;
      const q3 = nodesMap.sr3?.outputs?.[0] ?? 0;
      return {
        steps: [
          `Step 1: Serial DATA_IN = ${din} is sampled by STAGE 0 on every rising clock pulse.`,
          `Step 2: Bits shift right synchronously: [Q0, Q1, Q2, Q3] = [${q0}, ${q1}, ${q2}, ${q3}].`,
          `Step 3: Toggle DATA_IN between 1 and 0 to watch bit patterns travel down the register!`
        ],
        headers: ['DATA_IN', 'Q0', 'Q1', 'Q2', 'Q3'],
        rows: [
          ['1', '1', '0', '0', '0'],
          ['1', '1', '1', '0', '0'],
          ['0', '0', '1', '1', '0'],
          ['0', '0', '0', '1', '1'],
          [`${din} (LIVE)`, `${q0}`, `${q1}`, `${q2}`, `${q3}`]
        ],
        activeRowIndex: 4
      };
    }
  }
];

/**
 * ============================================================================
 * TACTILE WEB AUDIO RELAY CLICK SYNTHESIZER (ZERO EXTERNAL ASSETS)
 * ============================================================================
 */
class LabAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (val) {
      this.ensureContext();
      this.playSwitchClick(true);
    }
  }

  playSwitchClick(high = true) {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(high ? 880 : 540, now);
    osc.frequency.exponentialRampToValueAtTime(high ? 1320 : 320, now + 0.032);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.038);
  }

  playWireSnap() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1040, now + 0.065);
    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  }
}

/**
 * ============================================================================
 * DIGITAL LOGIC EVALUATION ENGINE (COMBINATIONAL + EDGE-TRIGGERED SEQUENTIAL)
 * ============================================================================
 */
function initializeCircuitNodes(rawNodes) {
  return rawNodes.map((n) => {
    const spec = COMPONENT_SPECS[n.type] || COMPONENT_SPECS.AND;
    const initVal = n.type === 'SWITCH' ? (n.state ? 1 : 0) : 0;
    return {
      ...n,
      state: initVal,
      inputs: new Array(spec.inputs.length).fill(0),
      outputs:
        n.type === 'SWITCH'
          ? [initVal]
          : n.type === 'DFF' || n.type === 'JKFF'
            ? [0, 1]
            : new Array(spec.outputs.length).fill(0),
      prevClk: 0
    };
  });
}

function evaluateCircuitStep(nodes, wires, clockLevel, isRisingClockEdge) {
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  // Set primary sources first
  nodes.forEach((n) => {
    if (n.type === 'SWITCH') {
      n.outputs[0] = n.state ? 1 : 0;
    } else if (n.type === 'CLOCK') {
      n.outputs[0] = clockLevel ? 1 : 0;
    }
  });

  // Relax combinational logic across 6 passes so deep gate chains converge immediately
  for (let pass = 0; pass < 6; pass++) {
    nodes.forEach((n) => {
      for (let i = 0; i < n.inputs.length; i++) {
        n.inputs[i] = 0;
      }
    });

    wires.forEach((w) => {
      const src = nodeMap[w.from];
      const dst = nodeMap[w.to];
      if (!src || !dst) return;
      const sig = src.outputs[w.fromPin] ? 1 : 0;
      if (w.toPin < dst.inputs.length && sig === 1) {
        dst.inputs[w.toPin] = 1;
      }
    });

    nodes.forEach((n) => {
      const [a = 0, b = 0, c = 0] = n.inputs;
      switch (n.type) {
        case 'AND':
          n.outputs[0] = a && b ? 1 : 0;
          break;
        case 'OR':
          n.outputs[0] = a || b ? 1 : 0;
          break;
        case 'NOT':
          n.outputs[0] = a ? 0 : 1;
          break;
        case 'NAND':
          n.outputs[0] = a && b ? 0 : 1;
          break;
        case 'NOR':
          n.outputs[0] = a || b ? 0 : 1;
          break;
        case 'XOR':
          n.outputs[0] = a !== b ? 1 : 0;
          break;
        case 'XNOR':
          n.outputs[0] = a === b ? 1 : 0;
          break;
        case 'FA': {
          const sum = a + b + c;
          n.outputs[0] = sum & 1;
          n.outputs[1] = (sum >> 1) & 1;
          break;
        }
        default:
          break;
      }
    });
  }

  // Evaluate positive-edge-triggered Flip-Flops on rising CLK input
  nodes.forEach((n) => {
    if (n.type === 'DFF') {
      const d = n.inputs[0] ? 1 : 0;
      const clkIn = n.inputs[1] ? 1 : 0;
      if (n.prevClk === 0 && clkIn === 1) {
        n.outputs[0] = d;
        n.outputs[1] = d ? 0 : 1;
      }
      n.prevClk = clkIn;
    } else if (n.type === 'JKFF') {
      const j = n.inputs[0] ? 1 : 0;
      const clkIn = n.inputs[1] ? 1 : 0;
      const k = n.inputs[2] ? 1 : 0;
      if (n.prevClk === 0 && clkIn === 1) {
        const currQ = n.outputs[0] ? 1 : 0;
        let nextQ = currQ;
        if (j === 0 && k === 1) nextQ = 0;
        else if (j === 1 && k === 0) nextQ = 1;
        else if (j === 1 && k === 1) nextQ = currQ ? 0 : 1;
        n.outputs[0] = nextQ;
        n.outputs[1] = nextQ ? 0 : 1;
      }
      n.prevClk = clkIn;
    }
  });

  if (isRisingClockEdge) {
    evaluateCircuitStep(nodes, wires, clockLevel, false);
  }
}

/**
 * 7-Segment Hexadecimal Lookup (Segments: a, b, c, d, e, f, g)
 */
const SEVEN_SEG_MAP = {
  0: [1, 1, 1, 1, 1, 1, 0],
  1: [0, 1, 1, 0, 0, 0, 0],
  2: [1, 1, 0, 1, 1, 0, 1],
  3: [1, 1, 1, 1, 0, 0, 1],
  4: [0, 1, 1, 0, 0, 1, 1],
  5: [1, 0, 1, 1, 0, 1, 1],
  6: [1, 0, 1, 1, 1, 1, 1],
  7: [1, 1, 1, 0, 0, 0, 0],
  8: [1, 1, 1, 1, 1, 1, 1],
  9: [1, 1, 1, 1, 0, 1, 1],
  10: [1, 1, 1, 0, 1, 1, 1], // A
  11: [0, 0, 1, 1, 1, 1, 1], // b
  12: [1, 0, 0, 1, 1, 1, 0], // C
  13: [0, 1, 1, 1, 1, 0, 1], // d
  14: [1, 0, 0, 1, 1, 1, 1], // E
  15: [1, 0, 0, 0, 1, 1, 1]  // F
};

/**
 * ============================================================================
 * MAIN APPLICATION COMPONENT: DIGILAB VIRTUAL LAB
 * ============================================================================
 */
export default function App() {
  // Persistent Preferences
  const [themeKey, setThemeKey] = useState(() => {
    try {
      const saved = localStorage.getItem('digilab_theme');
      return saved && LAB_THEMES[saved] ? saved : 'cyan';
    } catch {
      return 'cyan';
    }
  });

  const [smartboardMode, setSmartboardMode] = useState(() => {
    try {
      return localStorage.getItem('digilab_smartboard') === 'true';
    } catch {
      return false;
    }
  });

  const [showQuickBanner, setShowQuickBanner] = useState(() => {
    try {
      return localStorage.getItem('digilab_guide_dismissed') !== 'true';
    } catch {
      return true;
    }
  });

  const [activeExpId, setActiveExpId] = useState('exp03'); // Full Adder loaded live on startup
  const [isSandboxCustom, setIsSandboxCustom] = useState(false);
  const [clockRunning, setClockRunning] = useState(true);
  const [clockFreq, setClockFreq] = useState(1.2); // Hz
  const [soundOn, setSoundOn] = useState(false);

  // Navigation & Responsive Panels
  const [mobileTab, setMobileTab] = useState('circuit'); // 'circuit' | 'theory' | 'parts' | 'timing'
  const [leftDrawerTab, setLeftDrawerTab] = useState('syllabus'); // 'syllabus' | 'parts'
  const [leftDrawerOpen, setLeftDrawerOpen] = useState(true);
  const [rightDrawerOpen, setRightDrawerOpen] = useState(true);
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  // Selection & Telemetry Snapshot for Theory/Inspector Panels
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [selectedWireId, setSelectedWireId] = useState(null);
  const [pendingWireStart, setPendingWireStart] = useState(null); // { nodeId, pinIndex }
  const [liveSnapshot, setLiveSnapshot] = useState({
    nodesMap: {},
    switchNodes: [],
    wireCount: 0,
    nodeCount: 0
  });

  // Refs for Decoupled 60FPS Simulation, Camera Pan/Zoom & Logic Analyzer
  const canvasRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const analyzerCanvasRef = useRef(null);
  const audioRef = useRef(null);
  const themeRef = useRef(LAB_THEMES[themeKey]);
  const smartboardRef = useRef(smartboardMode);

  if (!audioRef.current) {
    audioRef.current = new LabAudioEngine();
  }

  // Mutable 60FPS Circuit State
  const simRef = useRef({
    nodes: [],
    wires: [],
    clockLevel: 0,
    clockAccum: 0,
    pulsePhase: 0,
    view: { panX: 0, panY: 0, zoom: 1 },
    pointer: {
      x: 0,
      y: 0,
      worldX: 0,
      worldY: 0,
      isDown: false,
      dragMode: null, // 'node' | 'pan' | 'wire'
      dragNodeId: null,
      dragOffsetX: 0,
      dragOffsetY: 0,
      panStartX: 0,
      panStartY: 0,
      movedDist: 0
    },
    waveHistory: {
      CLK: new Array(220).fill(0),
      IN_A: new Array(220).fill(0),
      IN_B: new Array(220).fill(0),
      OUT_1: new Array(220).fill(0),
      OUT_2: new Array(220).fill(0),
      sampleAccum: 0
    }
  });

  useEffect(() => {
    themeRef.current = LAB_THEMES[themeKey] || LAB_THEMES.cyan;
    try {
      localStorage.setItem('digilab_theme', themeKey);
    } catch {
      // Ignore storage errors
    }
  }, [themeKey]);

  useEffect(() => {
    smartboardRef.current = smartboardMode;
    try {
      localStorage.setItem('digilab_smartboard', String(smartboardMode));
    } catch {
      // Ignore storage errors
    }
  }, [smartboardMode]);

  const theme = LAB_THEMES[themeKey] || LAB_THEMES.cyan;

  // Sync compact React telemetry snapshot for Truth Table & Switch Strip
  const syncLiveSnapshot = useCallback(() => {
    const sim = simRef.current;
    const nodesMap = {};
    const switchNodes = [];
    sim.nodes.forEach((n) => {
      nodesMap[n.id] = {
        id: n.id,
        type: n.type,
        label: n.label,
        state: n.state,
        inputs: [...n.inputs],
        outputs: [...n.outputs]
      };
      if (n.type === 'SWITCH') {
        switchNodes.push({
          id: n.id,
          label: n.label,
          state: n.state ? 1 : 0
        });
      }
    });
    setLiveSnapshot({
      nodesMap,
      switchNodes,
      wireCount: sim.wires.length,
      nodeCount: sim.nodes.length
    });
  }, []);

  /**
   * Auto-Fit Camera Zoom & Pan so all circuit nodes center neatly inside viewport
   */
  const fitBoardToScreen = useCallback(() => {
    const wrap = canvasWrapRef.current;
    const sim = simRef.current;
    if (!wrap || sim.nodes.length === 0) {
      sim.view = { panX: 20, panY: 20, zoom: 1 };
      return;
    }

    const rect = wrap.getBoundingClientRect();
    const vw = Math.max(280, rect.width);
    const vh = Math.max(220, rect.height);

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    sim.nodes.forEach((n) => {
      const spec = COMPONENT_SPECS[n.type] || COMPONENT_SPECS.AND;
      minX = Math.min(minX, n.x - spec.w / 2 - 28);
      maxX = Math.max(maxX, n.x + spec.w / 2 + 28);
      minY = Math.min(minY, n.y - spec.h / 2 - 32);
      maxY = Math.max(maxY, n.y + spec.h / 2 + 32);
    });

    const contentW = Math.max(160, maxX - minX);
    const contentH = Math.max(140, maxY - minY);
    const pad = vw < 640 ? 24 : 52;

    const scaleX = (vw - pad * 2) / contentW;
    const scaleY = (vh - pad * 2) / contentH;
    const maxZoom = smartboardRef.current ? 1.35 : 1.18;
    const zoom = Math.max(0.45, Math.min(maxZoom, Math.min(scaleX, scaleY)));

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    sim.view = {
      zoom,
      panX: vw / 2 - centerX * zoom,
      panY: vh / 2 - centerY * zoom
    };
  }, []);

  /**
   * Load any of the 10 Syllabus Experiments onto the Breadboard
   */
  const loadExperiment = useCallback(
    (expId) => {
      const exp = SYLLABUS_EXPERIMENTS.find((e) => e.id === expId) || SYLLABUS_EXPERIMENTS[0];
      const built = exp.buildCircuit();
      const sim = simRef.current;

      sim.nodes = initializeCircuitNodes(built.nodes);
      sim.wires = built.wires.map((w) => ({ ...w }));
      sim.clockLevel = 0;
      sim.clockAccum = 0;

      Object.assign(sim.waveHistory, {
        CLK: new Array(220).fill(0),
        IN_A: new Array(220).fill(0),
        IN_B: new Array(220).fill(0),
        OUT_1: new Array(220).fill(0),
        OUT_2: new Array(220).fill(0),
        sampleAccum: 0
      });

      evaluateCircuitStep(sim.nodes, sim.wires, 0, false);

      setActiveExpId(exp.id);
      setIsSandboxCustom(false);
      setSelectedNodeId(null);
      setSelectedWireId(null);
      setPendingWireStart(null);
      syncLiveSnapshot();

      requestAnimationFrame(() => {
        fitBoardToScreen();
      });
    },
    [fitBoardToScreen, syncLiveSnapshot]
  );

  useEffect(() => {
    loadExperiment('exp03');
  }, [loadExperiment]);

  useEffect(() => {
    const id = requestAnimationFrame(() => fitBoardToScreen());
    return () => cancelAnimationFrame(id);
  }, [smartboardMode, mobileTab, fitBoardToScreen]);

  const toggleSwitchById = useCallback(
    (switchId) => {
      const sim = simRef.current;
      const node = sim.nodes.find((n) => n.id === switchId && n.type === 'SWITCH');
      if (!node) return;
      node.state = node.state ? 0 : 1;
      node.outputs[0] = node.state;
      audioRef.current?.playSwitchClick(node.state === 1);
      evaluateCircuitStep(sim.nodes, sim.wires, sim.clockLevel, false);
      syncLiveSnapshot();
    },
    [syncLiveSnapshot]
  );

  const handleSingleStepClock = useCallback(() => {
    setClockRunning(false);
    const sim = simRef.current;
    const prev = sim.clockLevel;
    const next = prev ? 0 : 1;
    sim.clockLevel = next;
    audioRef.current?.playSwitchClick(next === 1);
    evaluateCircuitStep(sim.nodes, sim.wires, next, prev === 0 && next === 1);
    syncLiveSnapshot();
  }, [syncLiveSnapshot]);

  const handleSpawnPart = useCallback(
    (partType) => {
      const sim = simRef.current;
      const wrap = canvasWrapRef.current;
      const rect = wrap ? wrap.getBoundingClientRect() : { width: 640, height: 420 };
      const centerWorldX =
        (rect.width / 2 - sim.view.panX) / sim.view.zoom + (Math.random() - 0.5) * 60;
      const centerWorldY =
        (rect.height / 2 - sim.view.panY) / sim.view.zoom + (Math.random() - 0.5) * 60;

      const countOfType = sim.nodes.filter((n) => n.type === partType).length + 1;
      const spec = COMPONENT_SPECS[partType];
      const newId = `part-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

      const created = initializeCircuitNodes([
        {
          id: newId,
          type: partType,
          label: `${spec.short}${countOfType}`,
          color: partType === 'LED' ? '#10B981' : undefined,
          x: Math.round(centerWorldX),
          y: Math.round(centerWorldY),
          state: 0
        }
      ])[0];

      sim.nodes.push(created);
      setIsSandboxCustom(true);
      setSelectedNodeId(newId);
      setSelectedWireId(null);
      setPendingWireStart(null);
      setMobileTab('circuit');
      audioRef.current?.playWireSnap();
      evaluateCircuitStep(sim.nodes, sim.wires, sim.clockLevel, false);
      syncLiveSnapshot();
    },
    [syncLiveSnapshot]
  );

  const handleDeleteSelected = useCallback(() => {
    const sim = simRef.current;
    if (selectedWireId) {
      sim.wires = sim.wires.filter((w) => w.id !== selectedWireId);
      setSelectedWireId(null);
      setIsSandboxCustom(true);
      evaluateCircuitStep(sim.nodes, sim.wires, sim.clockLevel, false);
      syncLiveSnapshot();
      return;
    }
    if (selectedNodeId) {
      sim.nodes = sim.nodes.filter((n) => n.id !== selectedNodeId);
      sim.wires = sim.wires.filter(
        (w) => w.from !== selectedNodeId && w.to !== selectedNodeId
      );
      setSelectedNodeId(null);
      setIsSandboxCustom(true);
      evaluateCircuitStep(sim.nodes, sim.wires, sim.clockLevel, false);
      syncLiveSnapshot();
    }
  }, [selectedNodeId, selectedWireId, syncLiveSnapshot]);

  const handleClearBoard = useCallback(() => {
    const sim = simRef.current;
    sim.nodes = [];
    sim.wires = [];
    setSelectedNodeId(null);
    setSelectedWireId(null);
    setPendingWireStart(null);
    setIsSandboxCustom(true);
    syncLiveSnapshot();
  }, [syncLiveSnapshot]);

  const adjustZoom = (factor) => {
    const sim = simRef.current;
    const wrap = canvasWrapRef.current;
    const rect = wrap ? wrap.getBoundingClientRect() : { width: 640, height: 420 };
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    const oldZoom = sim.view.zoom;
    const newZoom = Math.max(0.4, Math.min(2.2, oldZoom * factor));
    sim.view.panX = cx - ((cx - sim.view.panX) / oldZoom) * newZoom;
    sim.view.panY = cy - ((cy - sim.view.panY) / oldZoom) * newZoom;
    sim.view.zoom = newZoom;
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        setPendingWireStart(null);
        setSelectedNodeId(null);
        setSelectedWireId(null);
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        handleDeleteSelected();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDeleteSelected]);

  /**
   * ==========================================================================
   * POINTER / TOUCH INTERACTION HANDLERS (PHONE, MOUSE & SMARTBOARD STYLUS)
   * ==========================================================================
   */
  const screenToWorld = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return { wx: 0, wy: 0, sx: 0, sy: 0 };
    const rect = canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const { panX, panY, zoom } = simRef.current.view;
    return {
      sx,
      sy,
      wx: (sx - panX) / zoom,
      wy: (sy - panY) / zoom
    };
  };

  const hitTestPin = (wx, wy) => {
    const sim = simRef.current;
    const hitRadius = smartboardRef.current ? 19 : 14;
    for (let i = sim.nodes.length - 1; i >= 0; i--) {
      const node = sim.nodes[i];
      const { inputs, outputs } = getComponentPins(node);
      for (const outP of outputs) {
        if (Math.hypot(wx - outP.x, wy - outP.y) <= hitRadius) {
          return { kind: 'output', nodeId: node.id, pinIndex: outP.index };
        }
      }
      for (const inP of inputs) {
        if (Math.hypot(wx - inP.x, wy - inP.y) <= hitRadius) {
          return { kind: 'input', nodeId: node.id, pinIndex: inP.index };
        }
      }
    }
    return null;
  };

  const hitTestNode = (wx, wy) => {
    const sim = simRef.current;
    for (let i = sim.nodes.length - 1; i >= 0; i--) {
      const n = sim.nodes[i];
      const spec = COMPONENT_SPECS[n.type] || COMPONENT_SPECS.AND;
      if (
        Math.abs(wx - n.x) <= spec.w / 2 + 4 &&
        Math.abs(wy - n.y) <= spec.h / 2 + 4
      ) {
        return n;
      }
    }
    return null;
  };

  const hitTestWire = (wx, wy) => {
    const sim = simRef.current;
    const nodeMap = Object.fromEntries(sim.nodes.map((n) => [n.id, n]));
    for (let i = sim.wires.length - 1; i >= 0; i--) {
      const w = sim.wires[i];
      const src = nodeMap[w.from];
      const dst = nodeMap[w.to];
      if (!src || !dst) continue;
      const p1 = getComponentPins(src).outputs[w.fromPin];
      const p2 = getComponentPins(dst).inputs[w.toPin];
      if (!p1 || !p2) continue;

      const dx = Math.max(40, Math.abs(p2.x - p1.x) * 0.5);
      for (let t = 0.1; t <= 0.9; t += 0.1) {
        const mt = 1 - t;
        const bx =
          mt * mt * mt * p1.x +
          3 * mt * mt * t * (p1.x + dx) +
          3 * mt * t * t * (p2.x - dx) +
          t * t * t * p2.x;
        const by =
          mt * mt * mt * p1.y +
          3 * mt * mt * t * p1.y +
          3 * mt * t * t * p2.y +
          t * t * t * p2.y;
        if (Math.hypot(wx - bx, wy - by) <= 11) {
          return w;
        }
      }
    }
    return null;
  };

  const handlePointerDown = (e) => {
    if (e.button === 2) return;
    const { sx, sy, wx, wy } = screenToWorld(e.clientX, e.clientY);
    const sim = simRef.current;
    sim.pointer.isDown = true;
    sim.pointer.x = sx;
    sim.pointer.y = sy;
    sim.pointer.worldX = wx;
    sim.pointer.worldY = wy;
    sim.pointer.movedDist = 0;

    // 1. Check Pin Hit First
    const pinHit = hitTestPin(wx, wy);
    if (pinHit) {
      if (pinHit.kind === 'output') {
        setPendingWireStart({ nodeId: pinHit.nodeId, pinIndex: pinHit.pinIndex });
        sim.pointer.dragMode = 'wire';
        setSelectedWireId(null);
        return;
      }
      if (pinHit.kind === 'input' && pendingWireStart) {
        const exists = sim.wires.some(
          (w) =>
            w.from === pendingWireStart.nodeId &&
            w.fromPin === pendingWireStart.pinIndex &&
            w.to === pinHit.nodeId &&
            w.toPin === pinHit.pinIndex
        );
        if (!exists) {
          sim.wires.push({
            id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            from: pendingWireStart.nodeId,
            fromPin: pendingWireStart.pinIndex,
            to: pinHit.nodeId,
            toPin: pinHit.pinIndex
          });
          setIsSandboxCustom(true);
          audioRef.current?.playWireSnap();
          evaluateCircuitStep(sim.nodes, sim.wires, sim.clockLevel, false);
          syncLiveSnapshot();
        }
        setPendingWireStart(null);
        sim.pointer.dragMode = null;
        return;
      }
    }

    // 2. Check Component Body Hit
    const nodeHit = hitTestNode(wx, wy);
    if (nodeHit) {
      setPendingWireStart(null);
      setSelectedNodeId(nodeHit.id);
      setSelectedWireId(null);
      sim.pointer.dragMode = 'node';
      sim.pointer.dragNodeId = nodeHit.id;
      sim.pointer.dragOffsetX = wx - nodeHit.x;
      sim.pointer.dragOffsetY = wy - nodeHit.y;
      return;
    }

    // 3. Check Wire Hit
    const wireHit = hitTestWire(wx, wy);
    if (wireHit) {
      setPendingWireStart(null);
      setSelectedWireId(wireHit.id);
      setSelectedNodeId(null);
      sim.pointer.dragMode = null;
      return;
    }

    // 4. Empty Canvas Space -> Pan Viewport
    setPendingWireStart(null);
    setSelectedNodeId(null);
    setSelectedWireId(null);
    sim.pointer.dragMode = 'pan';
    sim.pointer.panStartX = sx - sim.view.panX;
    sim.pointer.panStartY = sy - sim.view.panY;
  };

  const handlePointerMove = (e) => {
    const { sx, sy, wx, wy } = screenToWorld(e.clientX, e.clientY);
    const sim = simRef.current;
    const dx = sx - sim.pointer.x;
    const dy = sy - sim.pointer.y;
    sim.pointer.movedDist += Math.hypot(dx, dy);
    sim.pointer.x = sx;
    sim.pointer.y = sy;
    sim.pointer.worldX = wx;
    sim.pointer.worldY = wy;

    if (!sim.pointer.isDown) return;

    if (sim.pointer.dragMode === 'node' && sim.pointer.dragNodeId) {
      const target = sim.nodes.find((n) => n.id === sim.pointer.dragNodeId);
      if (target) {
        target.x = wx - sim.pointer.dragOffsetX;
        target.y = wy - sim.pointer.dragOffsetY;
      }
    } else if (sim.pointer.dragMode === 'pan') {
      sim.view.panX = sx - sim.pointer.panStartX;
      sim.view.panY = sy - sim.pointer.panStartY;
    }
  };

  const handlePointerUp = (e) => {
    const sim = simRef.current;
    const wasTap = sim.pointer.movedDist < 7;

    if (sim.pointer.dragMode === 'wire' && pendingWireStart && !wasTap) {
      const { wx, wy } = screenToWorld(e.clientX, e.clientY);
      const pinHit = hitTestPin(wx, wy);
      if (pinHit && pinHit.kind === 'input') {
        const exists = sim.wires.some(
          (w) =>
            w.from === pendingWireStart.nodeId &&
            w.fromPin === pendingWireStart.pinIndex &&
            w.to === pinHit.nodeId &&
            w.toPin === pinHit.pinIndex
        );
        if (!exists) {
          sim.wires.push({
            id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            from: pendingWireStart.nodeId,
            fromPin: pendingWireStart.pinIndex,
            to: pinHit.nodeId,
            toPin: pinHit.pinIndex
          });
          setIsSandboxCustom(true);
          audioRef.current?.playWireSnap();
          evaluateCircuitStep(sim.nodes, sim.wires, sim.clockLevel, false);
          syncLiveSnapshot();
        }
        setPendingWireStart(null);
      }
    }

    if (sim.pointer.dragMode === 'node' && wasTap && sim.pointer.dragNodeId) {
      const node = sim.nodes.find((n) => n.id === sim.pointer.dragNodeId);
      if (node && node.type === 'SWITCH') {
        toggleSwitchById(node.id);
      }
    }

    sim.pointer.isDown = false;
    sim.pointer.dragMode = null;
    sim.pointer.dragNodeId = null;
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    const { wx, wy } = screenToWorld(e.clientX, e.clientY);
    const wireHit = hitTestWire(wx, wy);
    if (wireHit) {
      const sim = simRef.current;
      sim.wires = sim.wires.filter((w) => w.id !== wireHit.id);
      setIsSandboxCustom(true);
      evaluateCircuitStep(sim.nodes, sim.wires, sim.clockLevel, false);
      syncLiveSnapshot();
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const { sx, sy } = screenToWorld(e.clientX, e.clientY);
    const sim = simRef.current;
    const factor = e.deltaY < 0 ? 1.1 : 0.91;
    const oldZoom = sim.view.zoom;
    const newZoom = Math.max(0.4, Math.min(2.2, oldZoom * factor));
    sim.view.panX = sx - ((sx - sim.view.panX) / oldZoom) * newZoom;
    sim.view.panY = sy - ((sy - sim.view.panY) / oldZoom) * newZoom;
    sim.view.zoom = newZoom;
  };

  /**
   * ==========================================================================
   * DECOUPLED 60FPS CIRCUIT RENDERER & MULTI-CHANNEL LOGIC ANALYZER LOOP
   * ==========================================================================
   */
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncAccum = 0;

    const renderLoop = (now) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));

      const sim = simRef.current;
      const activeTheme = themeRef.current;
      const isSmart = smartboardRef.current;

      sim.pulsePhase = (sim.pulsePhase + dt * 2.2) % 1;

      // 1. Advance Square-Wave Clock Oscillator when Running
      const hasClockNode = sim.nodes.some((n) => n.type === 'CLOCK');
      if (clockRunning && hasClockNode) {
        const halfPeriod = 0.5 / Math.max(0.3, clockFreq);
        sim.clockAccum += dt;
        if (sim.clockAccum >= halfPeriod) {
          sim.clockAccum %= halfPeriod;
          const prev = sim.clockLevel;
          const next = prev ? 0 : 1;
          sim.clockLevel = next;
          evaluateCircuitStep(sim.nodes, sim.wires, next, prev === 0 && next === 1);
        }
      }

      // 2. Sample 5-Channel Logic Analyzer Waveforms (~30 samples/sec)
      const wh = sim.waveHistory;
      wh.sampleAccum += dt;
      if (wh.sampleAccum >= 0.033) {
        wh.sampleAccum = 0;
        const switches = sim.nodes.filter((n) => n.type === 'SWITCH');
        const outputs = sim.nodes.filter(
          (n) => n.type === 'LED' || n.type === 'DFF' || n.type === 'FA'
        );

        const clkSig = sim.clockLevel ? 1 : 0;
        const inASig = switches[0]?.outputs?.[0] ?? 0;
        const inBSig = switches[1]?.outputs?.[0] ?? 0;
        const out1Sig =
          outputs[0]?.type === 'LED'
            ? outputs[0]?.inputs?.[0] ?? 0
            : outputs[0]?.outputs?.[0] ?? 0;
        const out2Sig =
          outputs[1]?.type === 'LED'
            ? outputs[1]?.inputs?.[0] ?? 0
            : outputs[1]?.outputs?.[0] ?? 0;

        wh.CLK.push(clkSig);
        wh.CLK.shift();
        wh.IN_A.push(inASig);
        wh.IN_A.shift();
        wh.IN_B.push(inBSig);
        wh.IN_B.shift();
        wh.OUT_1.push(out1Sig);
        wh.OUT_1.shift();
        wh.OUT_2.push(out2Sig);
        wh.OUT_2.shift();
      }

      // ----------------------------------------------------------------------
      // 3. RENDER HIGH-DPI INTERACTIVE BREADBOARD CANVAS
      // ----------------------------------------------------------------------
      const canvas = canvasRef.current;
      const wrap = canvasWrapRef.current;
      if (canvas && wrap) {
        const rect = wrap.getBoundingClientRect();
        const width = Math.max(260, Math.floor(rect.width));
        const height = Math.max(200, Math.floor(rect.height));
        const dpr = Math.min(2, window.devicePixelRatio || 1);

        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
          canvas.width = width * dpr;
          canvas.height = height * dpr;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          ctx.fillStyle = activeTheme.boardBg;
          ctx.fillRect(0, 0, width, height);

          ctx.save();
          ctx.translate(sim.view.panX, sim.view.panY);
          ctx.scale(sim.view.zoom, sim.view.zoom);

          // Breadboard Solder-Pad Dot Matrix
          const gridStep = 28;
          const startX =
            Math.floor(-sim.view.panX / sim.view.zoom / gridStep) * gridStep - gridStep;
          const endX = startX + width / sim.view.zoom + gridStep * 3;
          const startY =
            Math.floor(-sim.view.panY / sim.view.zoom / gridStep) * gridStep - gridStep;
          const endY = startY + height / sim.view.zoom + gridStep * 3;

          ctx.fillStyle = activeTheme.gridDot;
          for (let gx = startX; gx < endX; gx += gridStep) {
            for (let gy = startY; gy < endY; gy += gridStep) {
              ctx.beginPath();
              ctx.arc(gx, gy, 1.35, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          const nodeMap = Object.fromEntries(sim.nodes.map((n) => [n.id, n]));

          const traceWirePath = (p1, p2) => {
            const dx = Math.max(38, Math.abs(p2.x - p1.x) * 0.48);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.bezierCurveTo(p1.x + dx, p1.y, p2.x - dx, p2.y, p2.x, p2.y);
          };

          // Render All PCB Wires
          sim.wires.forEach((w) => {
            const src = nodeMap[w.from];
            const dst = nodeMap[w.to];
            if (!src || !dst) return;
            const p1 = getComponentPins(src).outputs[w.fromPin];
            const p2 = getComponentPins(dst).inputs[w.toPin];
            if (!p1 || !p2) return;

            const isHigh = (src.outputs[w.fromPin] ?? 0) === 1;
            const isSel = selectedWireId === w.id;

            ctx.save();
            traceWirePath(p1, p2);
            ctx.lineCap = 'round';
            ctx.lineWidth = isSel
              ? isSmart
                ? 5.5
                : 4.5
              : isHigh
                ? isSmart
                  ? 4.2
                  : 3.0
                : isSmart
                  ? 3.0
                  : 2.1;

            if (isSel) {
              ctx.strokeStyle = '#EF4444';
            } else if (isHigh) {
              ctx.strokeStyle = activeTheme.wireHigh;
              ctx.shadowColor = activeTheme.wireHighGlow;
              ctx.shadowBlur = 9;
            } else {
              ctx.strokeStyle = activeTheme.wireLow;
            }
            ctx.stroke();
            ctx.shadowBlur = 0;

            if (isHigh) {
              const t = sim.pulsePhase;
              const mt = 1 - t;
              const dx = Math.max(38, Math.abs(p2.x - p1.x) * 0.48);
              const px =
                mt * mt * mt * p1.x +
                3 * mt * mt * t * (p1.x + dx) +
                3 * mt * t * t * (p2.x - dx) +
                t * t * t * p2.x;
              const py =
                mt * mt * mt * p1.y +
                3 * mt * mt * t * p1.y +
                3 * mt * t * t * p2.y +
                t * t * t * p2.y;

              ctx.fillStyle = '#FFFFFF';
              ctx.beginPath();
              ctx.arc(px, py, isSmart ? 3.8 : 2.8, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          });

          // Render Active Live Wiring Preview Line
          if (pendingWireStart) {
            const src = nodeMap[pendingWireStart.nodeId];
            const p1 = src ? getComponentPins(src).outputs[pendingWireStart.pinIndex] : null;
            if (p1) {
              ctx.save();
              ctx.setLineDash([6, 5]);
              ctx.strokeStyle = activeTheme.accent;
              ctx.lineWidth = 2.6;
              traceWirePath(p1, { x: sim.pointer.worldX, y: sim.pointer.worldY });
              ctx.stroke();
              ctx.restore();
            }
          }

          // Render All Components
          sim.nodes.forEach((n) => {
            const spec = COMPONENT_SPECS[n.type] || COMPONENT_SPECS.AND;
            const isSelected = selectedNodeId === n.id;
            const { inputs, outputs } = getComponentPins(n);

            ctx.save();

            if (isSelected) {
              ctx.strokeStyle = activeTheme.accent;
              ctx.lineWidth = 2;
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.roundRect(
                n.x - spec.w / 2 - 7,
                n.y - spec.h / 2 - 7,
                spec.w + 14,
                spec.h + 14,
                10
              );
              ctx.stroke();
              ctx.setLineDash([]);
            }

            ctx.fillStyle = activeTheme.gateFill;
            ctx.strokeStyle = isSelected ? activeTheme.accent : activeTheme.gateStroke;
            ctx.lineWidth = isSmart ? 2.4 : 1.7;
            ctx.beginPath();
            ctx.roundRect(n.x - spec.w / 2, n.y - spec.h / 2, spec.w, spec.h, 8);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = activeTheme.muted;
            ctx.font = isSmart
              ? '700 12px ui-monospace, SFMono-Regular, Menlo, monospace'
              : '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(n.label, n.x, n.y - spec.h / 2 - 6);

            if (n.type === 'SWITCH') {
              const on = n.state === 1;
              ctx.fillStyle = on ? activeTheme.highBadge : activeTheme.wireLow;
              ctx.beginPath();
              ctx.roundRect(n.x - 22, n.y - 12, 44, 24, 12);
              ctx.fill();

              ctx.fillStyle = '#FFFFFF';
              ctx.beginPath();
              ctx.arc(on ? n.x + 10 : n.x - 10, n.y, 8.5, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = '#FFFFFF';
              ctx.font = '800 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(on ? '1' : '0', on ? n.x - 9 : n.x + 9, n.y + 0.5);
              ctx.textBaseline = 'alphabetic';
            } else if (n.type === 'CLOCK') {
              const high = n.outputs[0] === 1;
              ctx.strokeStyle = high ? activeTheme.wireHigh : activeTheme.muted;
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(n.x - 22, n.y + 7);
              ctx.lineTo(n.x - 12, n.y + 7);
              ctx.lineTo(n.x - 12, n.y - 7);
              ctx.lineTo(n.x, n.y - 7);
              ctx.lineTo(n.x, n.y + 7);
              ctx.lineTo(n.x + 12, n.y + 7);
              ctx.lineTo(n.x + 12, n.y - 7);
              ctx.lineTo(n.x + 20, n.y - 7);
              ctx.stroke();
            } else if (n.type === 'LED') {
              const lit = (n.inputs[0] ?? 0) === 1;
              const ledCol = n.color || '#10B981';
              if (lit) {
                ctx.shadowColor = ledCol;
                ctx.shadowBlur = 18;
              }
              ctx.fillStyle = lit ? ledCol : activeTheme.isLight ? '#CBD5E1' : '#1E293B';
              ctx.beginPath();
              ctx.arc(n.x + 4, n.y, isSmart ? 14 : 11.5, 0, Math.PI * 2);
              ctx.fill();
              ctx.shadowBlur = 0;

              ctx.strokeStyle = lit ? '#FFFFFF' : activeTheme.gateStroke;
              ctx.lineWidth = 1.5;
              ctx.stroke();

              ctx.fillStyle = lit ? '#FFFFFF' : activeTheme.muted;
              ctx.font = '800 10px ui-monospace, SFMono-Regular, Menlo, monospace';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(lit ? '1' : '0', n.x + 4, n.y + 0.5);
              ctx.textBaseline = 'alphabetic';
            } else if (n.type === 'SEVENSEG') {
              const digit =
                (n.inputs[0] ? 1 : 0) +
                (n.inputs[1] ? 2 : 0) +
                (n.inputs[2] ? 4 : 0) +
                (n.inputs[3] ? 8 : 0);
              const segs = SEVEN_SEG_MAP[digit] || SEVEN_SEG_MAP[0];
              const litCol = '#EF4444';
              const offCol = activeTheme.isLight
                ? 'rgba(15,23,42,0.1)'
                : 'rgba(255,255,255,0.08)';

              const sx = n.x + 6;
              const sy = n.y - 8;
              const wSeg = 22;
              const hSeg = 24;

              const drawSeg = (active, x1, y1, x2, y2) => {
                ctx.save();
                ctx.strokeStyle = active ? litCol : offCol;
                if (active) {
                  ctx.shadowColor = litCol;
                  ctx.shadowBlur = 10;
                }
                ctx.lineWidth = 4.2;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
                ctx.restore();
              };

              drawSeg(segs[0], sx - wSeg / 2, sy - hSeg, sx + wSeg / 2, sy - hSeg);
              drawSeg(segs[1], sx + wSeg / 2, sy - hSeg + 2, sx + wSeg / 2, sy - 2);
              drawSeg(segs[2], sx + wSeg / 2, sy + 2, sx + wSeg / 2, sy + hSeg - 2);
              drawSeg(segs[3], sx - wSeg / 2, sy + hSeg, sx + wSeg / 2, sy + hSeg);
              drawSeg(segs[4], sx - wSeg / 2, sy + 2, sx - wSeg / 2, sy + hSeg - 2);
              drawSeg(segs[5], sx - wSeg / 2, sy - hSeg + 2, sx - wSeg / 2, sy - 2);
              drawSeg(segs[6], sx - wSeg / 2, sy, sx + wSeg / 2, sy);

              ctx.fillStyle = activeTheme.accent;
              ctx.font = '800 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
              ctx.textAlign = 'center';
              ctx.fillText(
                `HEX ${digit.toString(16).toUpperCase()} (${digit})`,
                n.x + 4,
                n.y + spec.h / 2 - 8
              );
            } else {
              ctx.fillStyle = activeTheme.text;
              ctx.font = isSmart
                ? '800 14px ui-monospace, SFMono-Regular, Menlo, monospace'
                : '800 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(spec.short, n.x, n.y - 3);

              ctx.fillStyle = activeTheme.muted;
              ctx.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
              ctx.fillText(spec.ic, n.x, n.y + 11);
              ctx.textBaseline = 'alphabetic';
            }

            // Render Input Pins
            inputs.forEach((pin) => {
              const high = (n.inputs[pin.index] ?? 0) === 1;
              ctx.fillStyle = high ? activeTheme.wireHigh : activeTheme.boardBg;
              ctx.strokeStyle = high ? activeTheme.wireHigh : activeTheme.gateStroke;
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(pin.x, pin.y, isSmart ? 6.2 : 4.6, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              if (spec.inputs.length > 1) {
                ctx.fillStyle = activeTheme.muted;
                ctx.font = '700 8px ui-monospace, SFMono-Regular, Menlo, monospace';
                ctx.textAlign = 'left';
                ctx.textBaseline = 'middle';
                ctx.fillText(pin.label, pin.x + 7, pin.y);
                ctx.textBaseline = 'alphabetic';
              }
            });

            // Render Output Pins
            outputs.forEach((pin) => {
              const high = (n.outputs[pin.index] ?? 0) === 1;
              const isStartPin =
                pendingWireStart &&
                pendingWireStart.nodeId === n.id &&
                pendingWireStart.pinIndex === pin.index;

              ctx.fillStyle = isStartPin
                ? '#F59E0B'
                : high
                  ? activeTheme.wireHigh
                  : activeTheme.boardBg;
              ctx.strokeStyle = isStartPin
                ? '#F59E0B'
                : high
                  ? activeTheme.wireHigh
                  : activeTheme.gateStroke;
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(pin.x, pin.y, isSmart ? 6.5 : 4.8, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              if (spec.outputs.length > 1) {
                ctx.fillStyle = activeTheme.muted;
                ctx.font = '700 8px ui-monospace, SFMono-Regular, Menlo, monospace';
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                ctx.fillText(pin.label, pin.x - 7, pin.y);
                ctx.textBaseline = 'alphabetic';
              }
            });

            ctx.restore();
          });

          ctx.restore();
          ctx.restore();
        }
      }

      // ----------------------------------------------------------------------
      // 4. RENDER MULTI-CHANNEL DIGITAL LOGIC ANALYZER STRIP
      // ----------------------------------------------------------------------
      const aCanvas = analyzerCanvasRef.current;
      if (aCanvas && aCanvas.parentElement) {
        const aRect = aCanvas.parentElement.getBoundingClientRect();
        const aw = Math.max(240, Math.floor(aRect.width));
        const ah = Math.max(85, Math.floor(aRect.height));
        const dpr = Math.min(2, window.devicePixelRatio || 1);

        if (aCanvas.width !== aw * dpr || aCanvas.height !== ah * dpr) {
          aCanvas.width = aw * dpr;
          aCanvas.height = ah * dpr;
        }

        const actx = aCanvas.getContext('2d');
        if (actx) {
          actx.save();
          actx.scale(dpr, dpr);

          actx.fillStyle = activeTheme.bg;
          actx.fillRect(0, 0, aw, ah);

          const channels = [
            { key: 'CLK', label: 'CLK', color: activeTheme.accent },
            { key: 'IN_A', label: 'IN_A', color: '#10B981' },
            { key: 'IN_B', label: 'IN_B', color: '#F59E0B' },
            { key: 'OUT_1', label: 'OUT1', color: '#EC4899' },
            { key: 'OUT_2', label: 'OUT2', color: '#8B5CF6' }
          ];

          const leftMargin = 54;
          const plotW = Math.max(80, aw - leftMargin - 12);
          const rowH = ah / channels.length;

          channels.forEach((ch, idx) => {
            const topY = idx * rowH;
            const midY = topY + rowH / 2;
            const highY = topY + 4;
            const lowY = topY + rowH - 4;

            actx.strokeStyle = activeTheme.border;
            actx.lineWidth = 0.8;
            actx.beginPath();
            actx.moveTo(0, topY + rowH);
            actx.lineTo(aw, topY + rowH);
            actx.stroke();

            const samples = wh[ch.key];
            const currVal = samples[samples.length - 1] ?? 0;

            actx.fillStyle = ch.color;
            actx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            actx.textAlign = 'left';
            actx.textBaseline = 'middle';
            actx.fillText(`${ch.label}:${currVal}`, 6, midY);

            actx.strokeStyle = ch.color;
            actx.lineWidth = 1.7;
            actx.beginPath();
            const stepX = plotW / (samples.length - 1);
            for (let s = 0; s < samples.length; s++) {
              const x = leftMargin + s * stepX;
              const y = samples[s] ? highY : lowY;
              if (s === 0) {
                actx.moveTo(x, y);
              } else {
                const prevY = samples[s - 1] ? highY : lowY;
                if (prevY !== y) {
                  actx.lineTo(x, prevY);
                }
                actx.lineTo(x, y);
              }
            }
            actx.stroke();
          });

          actx.restore();
        }
      }

      // ----------------------------------------------------------------------
      // 5. THROTTLED REACT SNAPSHOT SYNC (~130MS) FOR TRUTH TABLE & LIVE STEPS
      // ----------------------------------------------------------------------
      hudSyncAccum += rawDt;
      if (hudSyncAccum >= 0.13) {
        hudSyncAccum = 0;
        syncLiveSnapshot();
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, [clockRunning, clockFreq, pendingWireStart, selectedNodeId, selectedWireId, syncLiveSnapshot]);

  const currentExperiment = useMemo(
    () => SYLLABUS_EXPERIMENTS.find((e) => e.id === activeExpId) || SYLLABUS_EXPERIMENTS[0],
    [activeExpId]
  );

  const liveAnalysis = useMemo(
    () => currentExperiment.getLiveAnalysis(liveSnapshot.nodesMap),
    [currentExperiment, liveSnapshot.nodesMap]
  );

  const groupedUnits = useMemo(() => {
    const map = new Map();
    SYLLABUS_EXPERIMENTS.forEach((exp) => {
      if (!map.has(exp.unit)) map.set(exp.unit, []);
      map.get(exp.unit).push(exp);
    });
    return Array.from(map.entries());
  }, []);

  const selectedNodeObj = selectedNodeId ? liveSnapshot.nodesMap[selectedNodeId] : null;
  const selectedNodeSpec = selectedNodeObj ? COMPONENT_SPECS[selectedNodeObj.type] : null;

  const dismissBanner = () => {
    setShowQuickBanner(false);
    try {
      localStorage.setItem('digilab_guide_dismissed', 'true');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text
      }}
      className="h-dvh w-screen overflow-hidden flex flex-col font-sans select-none"
    >
      {/* ====================================================================
          TOP LAB HEADER BAR (BRAND, CLOCK, SMARTBOARD MODE, THEME, HELP)
      ==================================================================== */}
      <header
        style={{
          backgroundColor: theme.panel,
          borderColor: theme.border
        }}
        className="h-13 shrink-0 border-b px-2.5 sm:px-4 flex items-center justify-between gap-2 overflow-hidden"
      >
        {/* Brand Identity */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent
            }}
            className="w-8 h-8 rounded-lg border flex items-center justify-center"
          >
            <Cpu className="w-4 h-4" style={{ color: theme.accent }} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-base font-bold tracking-tight">DigiLab</span>
              <span
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent
                }}
                className="px-1.5 py-0.2 rounded text-[10px] font-bold hidden sm:inline"
              >
                VIRTUAL LAB
              </span>
            </div>
            <div style={{ color: theme.muted }} className="text-[10.5px] hidden md:block">
              Digital Electronics &amp; Logic Design Studio
            </div>
          </div>
        </div>

        {/* Active Experiment Badge (Desktop/Tablet) */}
        <div
          style={{
            backgroundColor: theme.panelAlt,
            borderColor: theme.border
          }}
          className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-lg border text-xs font-semibold truncate max-w-md"
        >
          <GraduationCap className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />
          <span className="truncate">
            {isSandboxCustom ? 'Custom Sandbox Circuit' : currentExperiment.title}
          </span>
        </div>

        {/* Clock Controls, Smartboard Toggle, Theme Swatches & Instructions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Clock Run/Pause & Single-Step */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="flex items-center gap-1 p-1 rounded-lg border"
          >
            <button
              type="button"
              onClick={() => setClockRunning((r) => !r)}
              title={clockRunning ? 'Pause Clock' : 'Run Clock'}
              style={{
                backgroundColor: clockRunning ? theme.accentSoft : 'transparent',
                color: clockRunning ? theme.accent : theme.muted
              }}
              className="px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1"
            >
              {clockRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{clockRunning ? 'RUN' : 'PAUSE'}</span>
            </button>

            <button
              type="button"
              onClick={handleSingleStepClock}
              title="Single-Step Clock Pulse"
              style={{ color: theme.text }}
              className="px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 hover:opacity-80"
            >
              <StepForward className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span className="hidden md:inline">STEP</span>
            </button>
          </div>

          {/* Classroom Smartboard Mode Toggle */}
          <button
            type="button"
            onClick={() => setSmartboardMode((s) => !s)}
            title="Enlarge gates, pins & truth-table fonts for classroom projectors/smartboards"
            style={{
              backgroundColor: smartboardMode ? theme.accent : theme.panelAlt,
              borderColor: smartboardMode ? theme.accent : theme.border,
              color: smartboardMode ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 transition-colors"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Smartboard Mode</span>
          </button>

          {/* 4 Lab Theme Swatches */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="hidden sm:flex items-center gap-1 p-1 rounded-lg border"
          >
            {Object.values(LAB_THEMES).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeKey(t.id)}
                title={t.name}
                style={{
                  backgroundColor: t.isLight ? '#FFFFFF' : t.accent,
                  borderColor: t.isLight ? '#0284C7' : 'transparent',
                  outline: themeKey === t.id ? `2px solid ${theme.text}` : 'none'
                }}
                className="w-4 h-4 rounded-xs border transition-transform hover:scale-110"
              />
            ))}
          </div>

          {/* Web Audio Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = !soundOn;
              setSoundOn(next);
              audioRef.current?.setEnabled(next);
            }}
            title="Toggle Switch Relay Audio"
            style={{
              backgroundColor: soundOn ? theme.accentSoft : theme.panelAlt,
              borderColor: soundOn ? theme.accent : theme.border,
              color: soundOn ? theme.accent : theme.muted
            }}
            className="p-1.5 rounded-lg border hidden sm:flex"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Prominent Lab Instructions Modal Button */}
          <button
            type="button"
            onClick={() => setInstructionsOpen(true)}
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent,
              color: theme.accent
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 hover:opacity-90"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Instructions</span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          MOBILE / TABLET VIEW SWITCHER BAR (<lg SCREENS ONLY)
      ==================================================================== */}
      <nav
        style={{
          backgroundColor: theme.panelAlt,
          borderColor: theme.border
        }}
        className="lg:hidden shrink-0 border-b px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        {[
          { id: 'circuit', label: '1. Lab Circuit', icon: Cpu },
          { id: 'theory', label: '2. Truth Table', icon: BookOpen },
          { id: 'parts', label: '3. Syllabus/Gates', icon: Layers },
          { id: 'timing', label: '4. Timing Wave', icon: Activity }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = mobileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              style={{
                backgroundColor: active ? theme.accent : theme.panel,
                color: active ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text,
                borderColor: active ? theme.accent : theme.border
              }}
              className="py-1.5 px-1 rounded-md border text-[11px] font-bold flex items-center justify-center gap-1 truncate"
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ====================================================================
          MAIN 3-ZONE VIRTUAL LAB WORKSPACE
      ==================================================================== */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* ==================================================================
            ZONE 1: LEFT SYLLABUS & SANDBOX COMPONENT DRAWER
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'parts' ? 'flex w-full' : 'hidden'
          } lg:flex ${
            leftDrawerOpen ? 'lg:w-72 xl:w-80' : 'lg:w-11'
          } shrink-0 border-r flex-col overflow-hidden transition-all duration-150`}
        >
          {/* Drawer Header & Collapse Toggle */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="h-10 shrink-0 border-b px-2.5 flex items-center justify-between"
          >
            {leftDrawerOpen ? (
              <div className="flex items-center gap-1 w-full">
                <button
                  type="button"
                  onClick={() => setLeftDrawerTab('syllabus')}
                  style={{
                    backgroundColor:
                      leftDrawerTab === 'syllabus' ? theme.accentSoft : 'transparent',
                    color: leftDrawerTab === 'syllabus' ? theme.accent : theme.muted
                  }}
                  className="flex-1 py-1 px-2 rounded text-[11px] font-bold flex items-center justify-center gap-1"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Syllabus (10)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLeftDrawerTab('parts')}
                  style={{
                    backgroundColor:
                      leftDrawerTab === 'parts' ? theme.accentSoft : 'transparent',
                    color: leftDrawerTab === 'parts' ? theme.accent : theme.muted
                  }}
                  className="flex-1 py-1 px-2 rounded text-[11px] font-bold flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Gates</span>
                </button>
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => setLeftDrawerOpen((o) => !o)}
              title={leftDrawerOpen ? 'Collapse Left Panel' : 'Expand Syllabus & Gates'}
              style={{ color: theme.muted }}
              className="hidden lg:flex p-1 rounded hover:opacity-80 shrink-0"
            >
              <ChevronRight
                className={`w-4 h-4 transition-transform ${leftDrawerOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {/* Drawer Scrollable Content */}
          {(leftDrawerOpen || mobileTab === 'parts') && (
            <div className="flex-1 overflow-y-auto p-2.5 space-y-3">
              {leftDrawerTab === 'syllabus' ? (
                groupedUnits.map(([unitName, exps]) => (
                  <div key={unitName} className="space-y-1">
                    <div
                      style={{ color: theme.muted }}
                      className="text-[10.5px] font-bold px-1 pt-1"
                    >
                      {unitName}
                    </div>
                    {exps.map((exp) => {
                      const isActive = !isSandboxCustom && activeExpId === exp.id;
                      return (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => {
                            loadExperiment(exp.id);
                            setMobileTab('circuit');
                          }}
                          style={{
                            backgroundColor: isActive ? theme.accentSoft : theme.panelAlt,
                            borderColor: isActive ? theme.accent : theme.border,
                            color: isActive ? theme.accent : theme.text
                          }}
                          className="w-full text-left px-2.5 py-2 rounded-lg border text-xs font-semibold transition-colors flex items-center justify-between gap-2"
                        >
                          <span className="truncate">{exp.title}</span>
                          {isActive && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                ))
              ) : (
                <div className="space-y-3">
                  <div style={{ color: theme.muted }} className="text-[11px]">
                    Tap any component below to spawn it onto the breadboard, then tap an Output Pin
                    (•) and Input Pin (•) to connect wires:
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      'SWITCH',
                      'CLOCK',
                      'AND',
                      'OR',
                      'NOT',
                      'NAND',
                      'NOR',
                      'XOR',
                      'XNOR',
                      'FA',
                      'DFF',
                      'JKFF',
                      'LED',
                      'SEVENSEG'
                    ].map((typeKey) => {
                      const sp = COMPONENT_SPECS[typeKey];
                      return (
                        <button
                          key={typeKey}
                          type="button"
                          onClick={() => handleSpawnPart(typeKey)}
                          style={{
                            backgroundColor: theme.panelAlt,
                            borderColor: theme.border,
                            color: theme.text
                          }}
                          className="p-2 rounded-lg border text-left hover:opacity-90 flex items-center justify-between gap-1"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">{sp.label}</div>
                            <div style={{ color: theme.muted }} className="text-[10px]">
                              {sp.ic}
                            </div>
                          </div>
                          <Plus className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />
                        </button>
                      );
                    })}
                  </div>

                  {selectedNodeSpec && (
                    <div
                      style={{
                        backgroundColor: theme.panelAlt,
                        borderColor: theme.accent
                      }}
                      className="p-2.5 rounded-xl border space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold" style={{ color: theme.accent }}>
                          Selected: {selectedNodeSpec.label}
                        </span>
                        <button
                          type="button"
                          onClick={handleDeleteSelected}
                          className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10.5px] font-bold flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                      <p style={{ color: theme.muted }} className="text-[11px]">
                        {selectedNodeSpec.desc}
                      </p>
                      {selectedNodeSpec.formula && (
                        <div
                          style={{ color: theme.text }}
                          className="text-[11px] font-mono font-bold"
                        >
                          Equation: {selectedNodeSpec.formula}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => loadExperiment(activeExpId)}
                      style={{
                        backgroundColor: theme.panelAlt,
                        borderColor: theme.border,
                        color: theme.text
                      }}
                      className="py-2 px-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Exp</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClearBoard}
                      style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.14)',
                        borderColor: 'rgba(239, 68, 68, 0.4)',
                        color: '#EF4444'
                      }}
                      className="py-2 px-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear Board</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </aside>

        {/* ==================================================================
            ZONE 2: CENTER INTERACTIVE BREADBOARD CANVAS + LOGIC ANALYZER STRIP
        ================================================================== */}
        <main
          className={`${
            mobileTab === 'circuit' || mobileTab === 'timing' ? 'flex' : 'hidden'
          } lg:flex flex-1 flex-col min-w-0 min-h-0 overflow-hidden`}
        >
          {/* Top Breadboard Canvas Area */}
          <div
            ref={canvasWrapRef}
            className={`${
              mobileTab === 'timing' ? 'hidden lg:block' : 'block'
            } relative flex-1 min-h-0 overflow-hidden`}
          >
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onContextMenu={handleContextMenu}
              onWheel={handleWheel}
              style={{ touchAction: 'none' }}
              className="w-full h-full block cursor-grab active:cursor-grabbing"
            />

            {/* Dismissible First-Time Quick-Start Hint Banner */}
            {showQuickBanner && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.accent
                }}
                className="absolute top-2.5 left-2.5 right-2.5 sm:right-auto sm:max-w-lg px-3 py-2 rounded-xl border shadow-lg flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Zap className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                  <span className="truncate">
                    Tap switches (<strong>0 ↔ 1</strong>), drag gates, tap{' '}
                    <strong>Output • → Input •</strong> to wire, or drag empty space to pan.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={dismissBanner}
                  style={{ color: theme.muted }}
                  className="p-1 rounded hover:opacity-80 shrink-0"
                  title="Dismiss hint"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Pending Wire Status Pill */}
            {pendingWireStart && (
              <div
                style={{
                  backgroundColor: '#F59E0B',
                  color: '#090704'
                }}
                className="absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-2"
              >
                <span>Tap any Input Pin (•) to connect wire</span>
                <button
                  type="button"
                  onClick={() => setPendingWireStart(null)}
                  className="underline"
                >
                  Cancel
                </button>
              </div>
            )}

            {/* Selected Wire / Node Floating Action Pill */}
            {(selectedWireId || selectedNodeId) && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border
                }}
                className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg border shadow-md flex items-center gap-2 text-xs"
              >
                <span className="font-semibold">
                  {selectedWireId
                    ? 'Trace Selected'
                    : selectedNodeSpec?.label || 'Component'}
                </span>
                <button
                  type="button"
                  onClick={handleDeleteSelected}
                  className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 font-bold flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            )}

            {/* Quick Input Switch Toggle Bar */}
            {liveSnapshot.switchNodes.length > 0 && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border
                }}
                className="absolute bottom-2.5 left-2.5 px-2 py-1.5 rounded-xl border shadow-md flex items-center gap-1.5 max-w-[72%] overflow-x-auto"
              >
                <span
                  style={{ color: theme.muted }}
                  className="text-[10.5px] font-bold shrink-0 px-1"
                >
                  Inputs:
                </span>
                {liveSnapshot.switchNodes.map((sw) => (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => toggleSwitchById(sw.id)}
                    style={{
                      backgroundColor: sw.state ? theme.highBadge : theme.panelAlt,
                      borderColor: sw.state ? theme.highBadge : theme.border,
                      color: sw.state ? '#FFFFFF' : theme.text
                    }}
                    className="px-2 py-1 rounded-md border text-[11px] font-mono font-bold shrink-0 transition-colors"
                  >
                    {sw.label}={sw.state}
                  </button>
                ))}
              </div>
            )}

            {/* Floating Corner Viewport Zoom & Fit Buttons */}
            <div
              style={{
                backgroundColor: theme.panel,
                borderColor: theme.border
              }}
              className="absolute bottom-2.5 right-2.5 p-1 rounded-xl border shadow-md flex items-center gap-1"
            >
              <button
                type="button"
                onClick={() => adjustZoom(0.86)}
                title="Zoom Out"
                style={{ color: theme.text }}
                className="p-1.5 rounded-lg hover:opacity-80"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={fitBoardToScreen}
                title="Fit Circuit to Screen"
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent
                }}
                className="px-2 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Fit</span>
              </button>
              <button
                type="button"
                onClick={() => adjustZoom(1.16)}
                title="Zoom In"
                style={{ color: theme.text }}
                className="p-1.5 rounded-lg hover:opacity-80"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Multi-Channel Digital Logic Analyzer Strip */}
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className={`${
              mobileTab === 'timing' ? 'flex-1' : 'h-32 sm:h-36'
            } shrink-0 border-t flex flex-col overflow-hidden`}
          >
            {/* Logic Analyzer Header & Clock Frequency Slider */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="h-8 shrink-0 border-b px-3 flex items-center justify-between gap-2 text-[11px]"
            >
              <div className="flex items-center gap-1.5 font-bold">
                <Activity className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                <span>Digital Logic Analyzer</span>
              </div>

              <div className="flex items-center gap-2">
                <Sliders className="w-3 h-3" style={{ color: theme.muted }} />
                <span style={{ color: theme.muted }} className="hidden sm:inline">
                  Clock Freq:
                </span>
                <input
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.1"
                  value={clockFreq}
                  onChange={(e) => setClockFreq(parseFloat(e.target.value))}
                  className="w-20 sm:w-28 accent-sky-500 cursor-pointer"
                />
                <span
                  style={{ color: theme.accent }}
                  className="font-mono font-bold w-12 text-right tabular-nums"
                >
                  {clockFreq.toFixed(1)} Hz
                </span>
              </div>
            </div>

            {/* Scrolling 5-Channel Square Wave Canvas */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <canvas ref={analyzerCanvasRef} className="w-full h-full block" />
            </div>
          </div>
        </main>

        {/* ==================================================================
            ZONE 3: RIGHT "HOW IT WORKS, BOOLEAN MATH & LIVE TRUTH TABLE" PANEL
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'theory' ? 'flex w-full' : 'hidden'
          } lg:flex ${
            rightDrawerOpen ? 'lg:w-80 xl:w-96' : 'lg:w-11'
          } shrink-0 border-l flex-col overflow-hidden transition-all duration-150`}
        >
          {/* Right Drawer Header */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="h-10 shrink-0 border-b px-2.5 flex items-center justify-between"
          >
            <button
              type="button"
              onClick={() => setRightDrawerOpen((o) => !o)}
              title={rightDrawerOpen ? 'Collapse Theory Panel' : 'Expand How It Works & Truth Table'}
              style={{ color: theme.muted }}
              className="hidden lg:flex p-1 rounded hover:opacity-80 shrink-0"
            >
              <ChevronRight
                className={`w-4 h-4 transition-transform ${rightDrawerOpen ? '' : 'rotate-180'}`}
              />
            </button>

            {rightDrawerOpen && (
              <div className="flex items-center gap-1.5 text-xs font-bold truncate">
                <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />
                <span className="truncate">How It Works &amp; Truth Table</span>
              </div>
            )}
          </div>

          {/* Scrollable Theory, Boolean Equations, Live Signal Trace & Highlighted Truth Table */}
          {(rightDrawerOpen || mobileTab === 'theory') && (
            <div
              className={`flex-1 overflow-y-auto p-3 space-y-3.5 ${
                smartboardMode ? 'text-sm' : 'text-xs'
              }`}
            >
              {/* Experiment Title & Unit */}
              <div
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: theme.border
                }}
                className="p-3 rounded-xl border space-y-1.5"
              >
                <div style={{ color: theme.accent }} className="text-[11px] font-bold">
                  {currentExperiment.unit}
                </div>
                <div className="font-bold text-sm leading-snug">
                  {isSandboxCustom
                    ? `${currentExperiment.title} (Modified)`
                    : currentExperiment.title}
                </div>
                <p style={{ color: theme.muted }} className="leading-relaxed">
                  <strong>Aim:</strong> {currentExperiment.aim}
                </p>
                <p style={{ color: theme.muted }} className="leading-relaxed">
                  <strong>Real-World Use:</strong> {currentExperiment.application}
                </p>
              </div>

              {/* 74xx IC Reference & Boolean Equations */}
              <div
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: theme.border
                }}
                className="p-3 rounded-xl border space-y-2"
              >
                <div className="font-bold flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                  <span>74xx IC Reference &amp; Boolean Algebra</span>
                </div>
                <div style={{ color: theme.muted }} className="text-[11px]">
                  {currentExperiment.icRef}
                </div>
                <div className="space-y-1 font-mono">
                  {currentExperiment.booleanEqs.map((eq) => (
                    <div
                      key={eq}
                      style={{
                        backgroundColor: theme.bg,
                        borderColor: theme.border,
                        color: theme.accent
                      }}
                      className="px-2.5 py-1 rounded border text-[11.5px] font-bold"
                    >
                      {eq}
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Step-by-Step Signal Propagation ("What is happening right now") */}
              <div
                style={{
                  backgroundColor: theme.accentSoft,
                  borderColor: theme.accent
                }}
                className="p-3 rounded-xl border space-y-1.5"
              >
                <div className="font-bold flex items-center gap-1.5" style={{ color: theme.accent }}>
                  <Zap className="w-3.5 h-3.5" />
                  <span>Live Signal Trace (Real Time)</span>
                </div>
                <div className="space-y-1.5 leading-relaxed">
                  {liveAnalysis.steps.map((st, i) => (
                    <div key={i} className="font-medium">
                      {st}
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Auto-Highlighted Truth Table */}
              <div
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: theme.border
                }}
                className="rounded-xl border overflow-hidden"
              >
                <div
                  style={{ borderColor: theme.border }}
                  className="px-3 py-2 border-b font-bold flex items-center justify-between"
                >
                  <span>Live Truth Table</span>
                  <span style={{ color: theme.accent }} className="text-[10.5px]">
                    Active Row Highlighted
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-center font-mono border-collapse">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: theme.bg,
                          borderColor: theme.border,
                          color: theme.muted
                        }}
                        className="border-b text-[11px]"
                      >
                        {liveAnalysis.headers.map((h) => (
                          <th key={h} className="py-1.5 px-2 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: theme.border }}>
                      {liveAnalysis.rows.map((row, rIdx) => {
                        const isActiveRow = rIdx === liveAnalysis.activeRowIndex;
                        return (
                          <tr
                            key={rIdx}
                            style={{
                              backgroundColor: isActiveRow ? theme.accentSoft : 'transparent',
                              color: isActiveRow ? theme.accent : theme.text,
                              borderColor: theme.border
                            }}
                            className={isActiveRow ? 'font-bold' : ''}
                          >
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="py-1.5 px-2">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* ====================================================================
          BUILT-IN "LAB INSTRUCTIONS / HOW TO USE" MODAL
      ==================================================================== */}
      {instructionsOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="w-full max-w-2xl max-h-[88dvh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-b flex items-center justify-between shrink-0"
            >
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" style={{ color: theme.accent }} />
                <span className="text-sm sm:text-base font-bold">
                  DigiLab — Student &amp; Classroom Lab Instructions
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="p-1.5 rounded-lg border"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable 5-Step Classroom Guide */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 text-xs sm:text-sm leading-relaxed">
              {[
                {
                  step: 'Step 1: Select Any Syllabus Experiment (Units 1 to 5)',
                  desc: 'Open the Syllabus drawer on the left (or tap "3. Syllabus/Gates" on mobile) to load any of the 10 ready-to-run experiments—from Basic & Universal Gates to Full Adders, Multiplexers, BCD 7-Segment Decoders, Flip-Flops, and Ripple Counters.'
                },
                {
                  step: 'Step 2: Flip Input Switches & Control the Clock',
                  desc: 'Tap or click any SW toggle switch directly on the breadboard (or use the bottom-left Inputs quick bar) to flip between 0 (LOW) and 1 (HIGH). For clocked circuits, use RUN / PAUSE or STEP to advance one rising clock pulse at a time.'
                },
                {
                  step: 'Step 3: Study Live Explanation & Auto-Highlighted Truth Table',
                  desc: 'Check the "How It Works & Truth Table" panel on the right (or tab "2. Truth Table" on mobile) to inspect 74xx IC numbers, Boolean equations, real-time step-by-step signal tracing, and the exact truth-table row matching your switches.'
                },
                {
                  step: 'Step 4: Build Custom Circuits (Sandbox Mode)',
                  desc: 'Switch to "Add Gates" to spawn AND, OR, NOT, NAND, NOR, XOR, XNOR, Full Adders, D/JK Flip-Flops, LEDs, or 7-Segment Displays. Drag components anywhere, tap an Output Pin (•) then an Input Pin (•) to connect wires, or select a wire/gate and tap Delete.'
                },
                {
                  step: 'Step 5: Phone & Classroom Smartboard Tips',
                  desc: 'Drag empty board space to pan, use the bottom-right (- / Fit / +) buttons to frame any circuit, and toggle "Smartboard Mode" + "Classroom Whiteboard Light" theme in the top bar for crystal-clear projector visibility.'
                }
              ].map((item) => (
                <div
                  key={item.step}
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: theme.border
                  }}
                  className="p-3.5 rounded-xl border space-y-1"
                >
                  <div className="font-bold" style={{ color: theme.accent }}>
                    {item.step}
                  </div>
                  <p style={{ color: theme.muted }}>{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-t flex items-center justify-between shrink-0"
            >
              <div style={{ color: theme.muted }} className="text-xs flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Optimized for Phone, Laptop &amp; Classroom Smartboard</span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.accent,
                  color: theme.isLight ? '#FFFFFF' : theme.bg
                }}
                className="px-4 py-2 rounded-lg text-xs font-bold"
              >
                Got It — Start Lab
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}