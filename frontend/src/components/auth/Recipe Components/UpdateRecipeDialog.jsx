import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import React, { useState } from 'react'


function UpdateRecipeDialog({open,setOpen}) {
    const [loading,setLoading] = useState(false)
  return (
    <div>
        <Dialog open={open} className="">
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Update Recipe</DialogTitle>
                </DialogHeader>
                <form >
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label htmlFor="name" className="text-right">
                                Recipe Name
                            </label>
                            <input id="name" className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label htmlFor="username" className="text-right">
                                Recipe Description
                            </label>
                            <input id="username" className="col-span-3" />
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button type="button" className="btn" onClick={() => setOpen(false)}>
                            Save changes
                        </button>
                    </div>
                    <div>
            {loading ? (
              <Button className="w-full my-3">
                <Loader2 className="mr-2 animate-spin h-4 w-4" /> Please wait
              </Button>
            ) : (
              <div>
                <Button
                  className="w-full my-3 bg-[#9e1d1df2] hover:bg-[#991c1c] text-white"
                  type="submit"
                >
                  Login
                </Button>
              </div>
            )}
          </div>
                </form>
            </DialogContent>
        </Dialog>
    </div>
  )
}

export default UpdateRecipeDialog