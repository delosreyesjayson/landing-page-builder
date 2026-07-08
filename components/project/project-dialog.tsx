"use client"

// import { useSecrets } from './pppoe-provider'
import { ProjectsActionDialog } from "./project-action-dialog"
import { useProjectCTX } from "./project-provider"
import { UpdateThemeDialog } from "./update-theme-dialog"

export function ProjectsDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useProjectCTX()
  return (
    <>
      <ProjectsActionDialog
        key="project-add"
        open={open === "add"}
        onOpenChange={() => setOpen("add")}
      />

      {currentRow && "id" in currentRow && open === "edit" && (
        <ProjectsActionDialog
          key={`project-edit-${currentRow.id}`}
          open={open === "edit"}
          onOpenChange={() => {
            setOpen("edit")
            setTimeout(() => {
              setCurrentRow(null)
            }, 500)
          }}
          currentRow={currentRow}
        />
      )}

      {currentRow && "theme" in currentRow && open === "theme-update" && (
        <UpdateThemeDialog
          key="theme-update"
          open={open === "theme-update"}
          onOpenChange={() => {
            setOpen("theme-update")
          }}
          currentRow={currentRow}
        />
      )}

      {/* <UsersInviteDialog
        key='user-invite'
        open={open === 'invite'}
        onOpenChange={() => setOpen('invite')}
      /> */}

      {/* {currentRow && (
        <>
          <UsersActionDialog
            key={`user-edit-${currentRow.secretId}`}
            open={open === 'edit'}
            onOpenChange={() => {
              setOpen('edit')
              setTimeout(() => {
                setCurrentRow(null)
              }, 500)
            }}
            currentRow={currentRow}
          />

          <UsersDeleteDialog
            key={`user-delete-${currentRow.secretId}`}
            open={open === 'delete'}
            onOpenChange={() => {
              setOpen('delete')
              setTimeout(() => {
                setCurrentRow(null)
              }, 500)
            }}
            currentRow={currentRow}
          />
          <SecretUpdateDialog
            key={`user-update-${currentRow.secretId}`}
            open={open === 'update'}
            onOpenChange={() => {
              setOpen('update')
              setTimeout(() => {
                setCurrentRow(null)
              }, 500)
            }}
            currentRow={currentRow}
          />
        </>
      )} */}
    </>
  )
}
