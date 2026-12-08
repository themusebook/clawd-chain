import Lean
namespace Clawd.BlockZero
def eligible (start close slot : Nat) : Bool :=
  decide (start ≤ slot ∧ slot < close)
def allocation (supply total demand : Nat) : Nat :=
  if total = 0 then 0 else supply * demand / total
theorem noEarly (start close slot : Nat) (h : slot < start) :
    eligible start close slot = false := by
  simp [eligible, Nat.not_le.mpr h]
theorem noLate (start close slot : Nat) (h : close ≤ slot) :
    eligible start close slot = false := by
  simp [eligible, Nat.not_lt.mpr h]
theorem zeroDemand (supply total : Nat) : allocation supply total 0 = 0 := by
  simp [allocation]
end Clawd.BlockZero
