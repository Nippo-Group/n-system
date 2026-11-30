let originalBodyOverflow: string | undefined
const scrollLockOwners = new Set<symbol>()

export const useBodyScrollLock = () => {
  const owner = Symbol()

  return (locked: boolean) => {
    if (locked) {
      if (scrollLockOwners.has(owner)) return

      if (scrollLockOwners.size === 0) {
        originalBodyOverflow = document.body.style.overflow
      }

      scrollLockOwners.add(owner)
      document.body.style.overflow = 'hidden'
      return
    }

    if (!scrollLockOwners.delete(owner)) return

    if (scrollLockOwners.size === 0) {
      document.body.style.overflow = originalBodyOverflow ?? ''
      originalBodyOverflow = undefined
    }
  }
}
