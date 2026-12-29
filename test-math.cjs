const fs = require('node:fs')
const src = fs.readFileSync(__dirname + '/client.js', 'utf8')
function block(a, b) {
  const i = src.indexOf(a), j = src.indexOf(b)
  if (i < 0 || j < 0) throw new Error('marker not found: ' + a + ' / ' + b)
  return src.slice(i + a.length, j)
}
const mathSrc = block('// <lv-math-block>', '// </lv-math-block>')
const math = new Function(mathSrc + '\nreturn { erf, normCdf, normPdf, invNorm, logGamma, tCdf, tPdf, invT }')()
const exprSrc = block('// <lv-expr-block>', '// </lv-expr-block>')
const { compileExpression } = new Function(exprSrc + '\nreturn { compileExpression }')()

let pass = 0, fail = 0
function near(name, got, want, tol = 1e-4) {
  const ok = Number.isFinite(got) && Math.abs(got - want) <= tol
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + ' = ' + got + ' (want ' + want + ')')
  ok ? pass++ : fail++
}
function eq(name, got, want) {
  const ok = got === want
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + ' = ' + got + ' (want ' + want + ')')
  ok ? pass++ : fail++
}
near('normCdf(0)', math.normCdf(0), 0.5, 1e-9)
near('normCdf(1.959964)', math.normCdf(1.959964), 0.975, 1e-5)
near('invNorm(0.975)', math.invNorm(0.975), 1.959964, 1e-4)
near('invNorm(0.995)', math.invNorm(0.995), 2.575829, 1e-4)
near('invNorm(0.025)', math.invNorm(0.025), -1.959964, 1e-4)
near('tCdf(2.1314495,15)', math.tCdf(2.1314495, 15), 0.975, 1e-5)
near('invT(0.975,15)', math.invT(0.975, 15), 2.1314495, 1e-3)
near('invT(0.995,15)', math.invT(0.995, 15), 2.946712, 1e-3)
near('invT(0.975,1)', math.invT(0.975, 1), 12.7062, 1e-2)
near('tCdf(0,5)', math.tCdf(0, 5), 0.5, 1e-9)
near('tCdf(-2.1314495,15)', math.tCdf(-2.1314495, 15), 0.025, 1e-5)
near('tPdf(0,1)', math.tPdf(0, 1), 1 / Math.PI, 1e-6)

const fn1 = compileExpression('x*(1-x)')
eq('expr parse ok', !!fn1.fn, true)
near('expr x=0.5', fn1.fn({ x: 0.5 }), 0.25, 1e-12)
near('expr x=0.25', fn1.fn({ x: 0.25 }), 0.1875, 1e-12)
const fn2 = compileExpression('a*x^2 + sin(pi*x) - 2')
eq('expr2 parse ok', !!fn2.fn, true)
near('expr2 x=1,a=3', fn2.fn({ x: 1, a: 3 }), 3 + Math.sin(Math.PI) - 2, 1e-9)
const fn3 = compileExpression('2x + 3(x-1)')
near('implicit mul', fn3.fn({ x: 2 }), 7, 1e-12)
eq('bad expr error', !!compileExpression('x$+1').error, true)
eq('unknown fn error', !!compileExpression('foo(x)').error, true)

console.log(`\n${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
