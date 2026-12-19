import { useRef } from 'react'
import { Trans } from 'react-i18next'
import type { TaskRecord } from '../types'
import { useStore, reuseConfig, editOutputs, removeTask } from '../store'
import { getPageScrollTop } from '../lib/pageScroll'
import { isMac, isTauri } from '../lib/platform'
import { getIndexesInRect } from '../lib/virtualGrid'
import { useDragSelect } from '../hooks/useDragSelect'
import { useFilteredGalleryTasks } from '../hooks/useFilteredGalleryTasks'
import { useVirtualGrid } from '../hooks/useVirtualGrid'
import { useVisibleTasks } from '../hooks/usePrivacyMode'
import { ImageIcon } from './icons'
import TaskCard from './TaskCard'
import { i18n, t, useLanguage } from '../lib/i18n'

export default function TaskGrid() {
  useLanguage()
  const tasks = useVisibleTasks()
  const filteredTasks = useFilteredGalleryTasks()
  const searchQuery = useStore((s) => s.searchQuery)
  const filterFavorite = useStore((s) => s.filterFavorite)
  const setDetailTaskId = useStore((s) => s.setDetailTaskId)
  const setConfirmDialog = useStore((s) => s.setConfirmDialog)
  const setShowPromptLibrary = useStore((s) => s.setShowPromptLibrary)
  const setShowSettings = useStore((s) => s.setShowSettings)
  const selectedTaskIds = useStore((s) => s.selectedTaskIds)
  const setSelectedTaskIds = useStore((s) => s.setSelectedTaskIds)
  const rootRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const lastToastTimeRef = useRef(0)
  const suppressClickUntil = useRef(0)

  // 框选回调经由 ref 读取最新列表
  const filteredTasksRef = useRef(filteredTasks)
  filteredTasksRef.current = filteredTasks
  const { startIndex, endIndex, paddingTop, paddingBottom, metricsRef } = useVirtualGrid(gridRef, filteredTasks.length)

  const { selectionBox } = useDragSelect({
    containerSelector: '[data-drag-select-surface]',
    itemSelector: '.task-card-wrapper',
    ignoreDraggable: false,
    initialSelectedIds: selectedTaskIds,
    onSelectionChange: setSelectedTaskIds,
    onSuppressClick: () => {
      suppressClickUntil.current = Date.now() + 250
    },
    onCtrlWheel: () => {
      const now = Date.now()
      if (now - lastToastTimeRef.current <= 3000) return
      lastToastTimeRef.current = now
      const keyName = isMac ? '⌘' : 'Ctrl'
      useStore.getState().showToast(t('taskGrid.releaseToUseTheScrollWheelOr', { keyName }), 'info')
    },
    getHitIds: (rect) => {
      if (!gridRef.current) return []
      // 虚拟列表只渲染了部分卡片，按布局计算框选范围内的全部卡片
      const list = filteredTasksRef.current
      const gridRect = gridRef.current.getBoundingClientRect()
      const gridLeft = gridRect.left + window.scrollX
      const gridTop = gridRect.top + getPageScrollTop()
      return getIndexesInRect(list.length, metricsRef.current, {
        left: rect.left - gridLeft,
        right: rect.right - gridLeft,
        top: rect.top - gridTop,
        bottom: rect.bottom - gridTop,
      }).map((idx) => list[idx].id)
    },
  })

  const handleDelete = (task: TaskRecord) => {
    setConfirmDialog({
      title: t('common.deleteTask'),
      message: t('common.deleteThisTaskImagesUsedOnlyBy'),
      tone: 'danger',
      action: () => removeTask(task),
    })
  }

  if (!filteredTasks.length) {
    return (
      <div className="text-center py-20 text-fg-faint">
        {searchQuery || filterFavorite ? (
          <p className="text-sm">{t('taskGrid.noMatchingTasks')}</p>
        ) : (
          <>
            <ImageIcon className="w-16 h-16 mx-auto mb-4 text-fg-disabled" strokeWidth={1} />
            <h2 className="text-base font-semibold text-fg-body">{t('taskGrid.workspaceTitle')}</h2>
            <p className="mt-2 text-sm">{t('taskGrid.enterAPromptToGenerateAnImage')}</p>
            <p className="mx-auto mt-2 max-w-md px-4 text-xs leading-relaxed">{t('taskGrid.supportedModelsHint')}</p>
            <button
              type="button"
              onClick={() => setShowPromptLibrary(true)}
              className="group mx-auto mt-5 flex w-full max-w-xl items-center justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-white/90 px-4 py-3 text-left shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_16px_36px_rgba(16,185,129,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 dark:border-emerald-400/10 dark:bg-white/[0.04] dark:hover:border-emerald-300/20 dark:hover:bg-white/[0.06] sm:px-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:group-hover:bg-emerald-400/15">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
                    <path d="M8 7h8" />
                    <path d="M8 11h6" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">{t('header.promptLibrary')}</div>
                  <div className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                    {t('taskGrid.promptLibraryDesc')}
                  </div>
                </div>
              </div>
              <div className="shrink-0 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-emerald-600/20 transition group-hover:bg-emerald-700 dark:bg-emerald-400 dark:text-emerald-950 dark:group-hover:bg-emerald-300">
                {t('common.open')}
              </div>
            </button>
            {isTauri && !tasks.length && (
              <p className="mt-3 text-xs">
                <Trans
                  i18n={i18n}
                  i18nKey="taskGrid.webMigrationHint"
                  components={{
                    strong: <strong className="font-semibold" />,
                    importBtn: (
                      <button
                        type="button"
                        onClick={() => setShowSettings(true, 'data')}
                        className="mx-0.5 text-tone-blue hover:text-tone-blue-strong hover:underline"
                      />
                    ),
                  }}
                />
              </p>
            )}
          </>
        )}
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      data-task-grid-root
      className="relative min-h-[50vh] pb-10"
    >
      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" style={{ paddingTop, paddingBottom }}>
        {filteredTasks.slice(startIndex, endIndex).map((task) => (
          <div key={task.id} className="task-card-wrapper" data-task-id={task.id}>
            <TaskCard
              task={task}
              onClick={(e) => {
                if (Date.now() < suppressClickUntil.current) {
                  e.preventDefault()
                  return
                }
                suppressClickUntil.current = 0
                const isCtrl = isMac ? e.metaKey : e.ctrlKey
                if (isCtrl) {
                  useStore.getState().toggleTaskSelection(task.id)
                  return
                }

                setDetailTaskId(task.id, { type: 'gallery' })
              }}
              onReuse={() => reuseConfig(task)}
              onEditOutputs={() => editOutputs(task)}
              onDelete={() => handleDelete(task)}
              isSelected={selectedTaskIds.includes(task.id)}
            />
          </div>
        ))}
      </div>
      {selectionBox && (
        <div
          className="fixed bg-blue-500/20 border border-blue-500/50 pointer-events-none z-[30]"
          style={{
            left: Math.min(selectionBox.startPageX, selectionBox.currentPageX) - window.scrollX,
            top: Math.min(selectionBox.startPageY, selectionBox.currentPageY) - getPageScrollTop(),
            width: Math.abs(selectionBox.currentPageX - selectionBox.startPageX),
            height: Math.abs(selectionBox.currentPageY - selectionBox.startPageY),
          }}
        />
      )}
    </div>
  )
}
