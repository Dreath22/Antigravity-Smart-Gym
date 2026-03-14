"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { AlertTriangle, ShieldCheck, Dumbbell, X, ListChecks, Info } from "lucide-react"

import { cn } from "@/lib/utils"
import { Exercise, generateRoutine } from "@/constants/exercises"

const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogPortal = DialogPrimitive.Portal
const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/40 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background/80 backdrop-blur-xl p-6 shadow-2xl shadow-primary/20 duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-3xl dark:border-white/10 dark:bg-zinc-950/80 dialog-glass",
        className
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-full p-2 opacity-70 ring-offset-background transition-opacity hover:opacity-100 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

interface SafetyAgentProps {
  exercise: Exercise | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SafetyAgent({ exercise, isOpen, onOpenChange }: SafetyAgentProps) {
  const generatedRoutine = React.useMemo(() => {
    if (!exercise?.muscleGroup) return [];
    return generateRoutine(exercise.muscleGroup);
  }, [exercise?.muscleGroup]);

  if (!exercise) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden">
        {/* Decorative Top Gradient */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-purple-500 to-primary" />

        <div className="flex flex-col gap-6 pt-2">
          {/* Header */}
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary shrink-0 ring-1 ring-primary/20 shadow-inner">
              <Dumbbell className="w-6 h-6" />
            </div>
            <div>
              <DialogPrimitive.Title asChild>
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  {exercise.name}
                </h2>
              </DialogPrimitive.Title>
              <DialogPrimitive.Description asChild>
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-full bg-muted text-xs">
                    {exercise.variation}
                  </span>
                  <span className="text-xs tracking-wider uppercase opacity-70">
                    {exercise.muscleGroup}
                  </span>
                </p>
              </DialogPrimitive.Description>
            </div>
          </div>

          <div className="grid gap-4">
            {/* Risk Card */}
            <div className="relative overflow-hidden rounded-2xl border border-destructive/20 bg-destructive/5 p-4 data-card-glow">
              <div className="flex items-start gap-3 relative z-10">
                <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-destructive mb-1">Biomechanical Risk</h3>
                  <p className="text-sm leading-relaxed text-destructive/90 font-medium">
                    {exercise.primaryRisk}
                  </p>
                </div>
              </div>
            </div>

            {/* Mitigation Card */}
            <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 data-card-glow mb-2">
              <div className="flex items-start gap-3 relative z-10">
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-emerald-500 mb-1">Mitigation Strategy</h3>
                  <p className="text-sm leading-relaxed text-emerald-600 dark:text-emerald-400 font-medium">
                    {exercise.mitigationStrategy}
                  </p>
                </div>
              </div>
            </div>

            {/* Related Routine Generator */}
            <div className="pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 mb-3">
                <ListChecks className="w-4 h-4 text-primary" />
                <h4 className="text-sm font-semibold text-foreground">Recommended Routine</h4>
              </div>

              <div className="space-y-2">
                {generatedRoutine.length > 0 ? (
                  generatedRoutine.map((ex, idx) => (
                    <div key={ex.id} className="flex items-center gap-3 p-3 rounded-xl bg-background/50 border border-white/5 data-card-glow hover:bg-white/5 transition-colors">
                      <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">
                        {idx + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{ex.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{ex.variation}</p>
                      </div>
                      {idx === 0 && (
                        <span className="text-[10px] uppercase font-bold tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full shrink-0">
                          Primary
                        </span>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground italic">No routine data available for this group.</p>
                )}
              </div>

              {/* Safety Note connected to the primary exercise */}
              {generatedRoutine.length > 0 && (
                <div className="mt-4 p-3 rounded-xl bg-secondary/30 border border-border/50 flex items-start gap-3">
                  <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Safety Note:</strong> Because <span className="text-foreground font-medium">{generatedRoutine[0].name}</span> is your primary compound movement, be mindful of <span className="italic">{generatedRoutine[0].primaryRisk.toLowerCase()}</span> throughout the session.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
