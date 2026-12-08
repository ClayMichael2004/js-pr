async function examGrader(timeout, exercises) {
  let grade = 0
  let timer
  const deadline = new Promise((_, rej) => {
    timer = setTimeout(rej, timeout)
  })

  try {
    for (const ex of exercises) {
      const res = await Promise.race([typeof ex === 'function' ? ex() : ex, deadline])
      grade += res.note
    }
  } catch {}

  clearTimeout(timer)
  return grade
}



const exercises = [
  () =>
    new Promise((res) => setTimeout(() => res({ time: 1000, note: 15 }), 1000)),
  () =>
    new Promise((res) => setTimeout(() => res({ time: 2000, note: 18 }), 2000)),
  () =>
    new Promise((res) => setTimeout(() => res({ time: 500, note: 12 }), 500)),
];

examGrader(3000, exercises).then((finalGrade) => {
  console.log(`Final Grade: ${finalGrade}`);
});

examGrader(4000, exercises).then((finalGrade) => {
  console.log(`Final Grade: ${finalGrade}`);
});