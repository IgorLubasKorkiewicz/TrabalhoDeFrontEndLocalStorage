
function contarTarefasAFazer(string)
{
  let A = string.substring(0, string.indexOf("-"));
  let M = string.substring(string.indexOf("-") +1,string.lastIndexOf("-"));
  let D = string.substring(string.lastIndexOf("-") +1); 
  
  if (A > year|| (A == year && M > month)|| (A == year && M == month && D > day))
    {
      return 1
    } else {return 0}
}