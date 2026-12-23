import { useEffect, useRef } from 'react'
import { clearFailedTasks, useStore, taskMatchesFilterStatus, taskMatchesSearchQuery } from '../store'
import { ALL_FAVORITES_COLLECTION_ID, getTaskFavoriteCollectionIds } from '../lib/favoriteState'
import { isPrivacyHiddenTask } from '../lib/privacyMode'
import { ChevronLeftIcon, CollectionManageIcon, FavoriteIcon, SearchIcon, TrashIcon } from './icons'
import Select from './Select'
import { TooltipButton } from './TooltipButton'
import { t, useLanguage } from '../lib/i18n'

export default function SearchBar() {
  useLanguage()
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const searchQuery = useStore((s) => s.searchQuery)
  const setSearchQuery = useStore((s) => s.setSearchQuery)
  const filterStatus = useStore((s) => s.filterStatus)
  const setFilterStatus = useStore((s) => s.setFilterStatus)
  const clearSelection = useStore((s) => s.clearSelection)
  const filterFavorite = useStore((s) => s.filterFavorite)
  const setFilterFavorite = useStore((s) => s.setFilterFavorite)
  const activeFavoriteCollectionId = useStore((s) => s.activeFavoriteCollectionId)
  const setActiveFavoriteCollectionId = useStore((s) => s.setActiveFavoriteCollectionId)
  const openManageCollectionsModal = useStore((s) => s.openManageCollectionsModal)
  const failedCount = useStore((s) => {
    const q = s.searchQuery.trim().toLowerCase()
    return s.tasks.filter((task) => {
      if (!taskMatchesFilterStatus(task, 'error') || isPrivacyHiddenTask(s.privacyMode, task)) return false
      if (s.filterFavorite) {
        if (!task.isFavorite) return false
        if (s.activeFavoriteCollectionId && s.activeFavoriteCollectionId !== ALL_FAVORITES_COLLECTION_ID && !getTaskFavoriteCollectionIds(task, s.defaultFavoriteCollectionId).includes(s.activeFavoriteCollectionId)) return false
      }
      return taskMatchesSearchQuery(task, q)
    }).length
  })
  const setConfirmDialog = useStore((s) => s.setConfirmDialog)
  const privacyMode = useStore((s) => Boolean(s.privacyMode))
  const inCollectionOverview = filterFavorite && !activeFavoriteCollectionId
  const isFailedFilter = filterStatus === 'error'
  const favoriteTooltip = activeFavoriteCollectionId ? t('searchBar.backToCollections') : filterFavorite ? t('searchBar.leaveCollection') : t('searchBar.collections')

  useEffect(() => {
    const handleDocumentMouseDown = (event: MouseEvent) => {
      if (document.activeElement !== inputRef.current) return

      const target = event.target instanceof Element ? event.target : document.elementFromPoint(event.clientX, event.clientY)
      if (!target) return
      if (rootRef.current?.contains(target)) return
      if (!target.closest('[data-drag-select-surface]')) return
      if (target.closest('.task-card-wrapper, .favorite-collection-card-wrapper')) return

      inputRef.current?.blur()
    }

    document.addEventListener('mousedown', handleDocumentMouseDown, true)
    return () => document.removeEventListener('mousedown', handleDocumentMouseDown, true)
  }, [])

  const handleFavoriteClick = () => {
    if (activeFavoriteCollectionId) {
      setActiveFavoriteCollectionId(null)
      return
    }
    setFilterFavorite(!filterFavorite)
  }

  const handleClearFailed = () => {
    const state = useStore.getState()
    const q = state.searchQuery.trim().toLowerCase()
    const failedTaskIds = state.tasks
      .filter((task) => {
        if (!taskMatchesFilterStatus(task, 'error') || isPrivacyHiddenTask(state.privacyMode, task)) return false
        if (state.filterFavorite) {
          if (!task.isFavorite) return false
          if (state.activeFavoriteCollectionId && state.activeFavoriteCollectionId !== ALL_FAVORITES_COLLECTION_ID && !getTaskFavoriteCollectionIds(task, state.defaultFavoriteCollectionId).includes(state.activeFavoriteCollectionId)) return false
        }
        return taskMatchesSearchQuery(task, q)
      })
      .map((task) => task.id)
    const failedTaskCount = failedTaskIds.length
    if (failedTaskCount === 0) return

    setConfirmDialog({
      title: t('searchBar.clearFailedResults'),
      message: t('searchBar.clearFailuresInTheCurrentFilterTasks', { failedTaskCount }),
      confirmText: t('common.clear'),
      cancelText: t('common.cancel'),
      tone: 'danger',
      action: () => clearFailedTasks(failedTaskIds),
    })
  }

  const handleStatusChange = (val: any) => {
    if (val === filterStatus) return
    setFilterStatus(val)
    clearSelection()
  }

  return (
    <div ref={rootRef} data-no-drag-select className="mt-6 mb-4 flex gap-3">
      <div className="flex gap-2 flex-shrink-0 z-20">
        {!privacyMode && (
          <TooltipButton
            tooltip={favoriteTooltip}
            onClick={handleFavoriteClick}
            className={`p-2.5 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/40 ${
              filterFavorite
                ? 'border-yellow-400 bg-yellow-50 dark:bg-yellow-500/10 text-yellow-500 shadow-[0_0_0_3px_rgba(250,204,21,0.12)]'
                : 'border-gray-200 dark:border-white/[0.08] bg-white dark:bg-gray-900 text-gray-400 hover:text-yellow-500 hover:border-yellow-300/70 hover:bg-yellow-50/60 dark:hover:bg-yellow-500/[0.06]'
            }`}
            ariaPressed={filterFavorite}
          >
            {activeFavoriteCollectionId ? <ChevronLeftIcon className="w-5 h-5" /> : <FavoriteIcon filled={filterFavorite} className="w-5 h-5" />}
          </TooltipButton>
        )}
        {inCollectionOverview && (
          <TooltipButton
            tooltip={t('common.manageCollections')}
            onClick={openManageCollectionsModal}
            className="p-2.5 rounded-xl border border-transparent bg-fill text-fg-faint hover:bg-fill-hover transition-all"
          >
            <CollectionManageIcon className="w-5 h-5" />
          </TooltipButton>
        )}
        {!inCollectionOverview && (
          <>
            <div className="relative w-max min-w-[5.25rem] max-w-[9rem] shrink-0">
              <Select
                fitOptions
                value={filterStatus}
                onChange={handleStatusChange}
                options={[
                  { label: t('common.all'), value: 'all' },
                  { label: t('searchBar.completed'), value: 'done' },
                  { label: t('searchBar.generating'), value: 'running' },
                  { label: t('common.failed'), value: 'error' },
                ]}
                className="px-3 py-2.5 rounded-xl border border-transparent bg-fill hover:bg-fill-hover text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
              />
            </div>
            {isFailedFilter && (
              <TooltipButton
                tooltip={failedCount > 0 ? t('searchBar.clearFailedTasks', { count: failedCount }) : t('searchBar.noFailedTasks')}
                onClick={handleClearFailed}
                disabled={failedCount === 0}
                showOnClick={failedCount === 0}
                className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-transparent bg-fill text-fg-faint transition-all hover:bg-fill-hover hover:text-fg-secondary focus:outline-none focus:ring-2 focus:ring-blue-500/30 aria-disabled:cursor-not-allowed aria-disabled:opacity-55 aria-disabled:hover:bg-fill aria-disabled:hover:text-fg-faint"
              >
                <TrashIcon className="h-[18px] w-[18px]" />
              </TooltipButton>
            )}
          </>
        )}
      </div>
      <div className="relative z-10 flex-1">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-faint pointer-events-none" />
        <input
          ref={inputRef}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          type="text"
          placeholder={inCollectionOverview ? t('searchBar.searchCollections') : t('searchBar.searchPromptsAndParameters')}
          aria-label={inCollectionOverview ? t('searchBar.searchCollections') : t('searchBar.searchPromptsAndParameters')}
          className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-transparent bg-fill text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label={t('common.clear')}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-white/[0.08] dark:hover:text-gray-200 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
