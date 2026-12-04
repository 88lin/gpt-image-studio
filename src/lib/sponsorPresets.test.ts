import { describe, expect, it, vi } from 'vitest'
import { DEFAULT_PARAMS } from '../types'
import { createDefaultOpenAIProfile } from '../providers/profileConfig'
import { importCustomProviderSettingsFromJson } from '../providers/providerImport'
import { mergePresetImportedSettings } from '../providers/presetMerge'
import { callImageApi } from '../providers/registry'
import { getActiveApiProfile, normalizeSettings } from '../store/settingsSchema'
import { mergeSponsorPresets } from './sponsorPresets'

describe('JSON sponsor presets', () => {
  it('loads the default OpenAI profile and both sponsor presets without an environment variable', () => {
    const current = normalizeSettings({ profiles: [createDefaultOpenAIProfile()] })
    const imported = mergeSponsorPresets(null, current)
    expect(imported.profiles.map((profile) => profile.id)).toEqual(['default-openai', 'sheapi', 'lyzm'])
    expect(imported.profiles.find((profile) => profile.id === 'sheapi')).toMatchObject({
      baseUrl: 'https://www.sheapi.top/v1', apiKey: '',
      model: 'gpt-image-2.6, gpt-image-2.6-sunburst, gpt-image-2.6-flare, gpt-image-2.5-sunburst, gpt-image-2.5-flare, gpt-image-2',
      imageGenerationModel: 'gpt-image-2.6',
      codexCli: false, streamImages: false, apiProxy: false,
    })
    expect(getActiveApiProfile(normalizeSettings({ profiles: imported.profiles, activeProfileId: 'sheapi' })).model).toBe('gpt-image-2.6')
    expect(imported.profiles.find((profile) => profile.id === 'lyzm')).toMatchObject({
      name: '生图小站', provider: 'openai', apiMode: 'images',
      baseUrl: 'https://llm.lyzm.xyz/v1', apiKey: '',
      model: 'gpt-image-2.6, gpt-image-2.5, gpt-image-2',
      codexCli: false, streamImages: false, apiProxy: false,
    })
    expect(getActiveApiProfile(normalizeSettings({ profiles: imported.profiles, activeProfileId: 'lyzm' })).model).toBe('gpt-image-2.6')
    const merged = mergePresetImportedSettings(current, imported)
    expect(merged.settings.activeProfileId).toBe('default-openai')
  })

  it('sends generation and edit requests to the selected 生图小站 models', async () => {
    const current = normalizeSettings({})
    const merged = mergePresetImportedSettings(current, mergeSponsorPresets(null, current))
    const profiles = merged.settings.profiles.map((profile) => profile.id === 'lyzm' ? { ...profile, apiKey: 'test-key' } : profile)
    const settings = normalizeSettings({ ...merged.settings, profiles, activeProfileId: 'lyzm' })
    const originalFetch = globalThis.fetch
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
      if (String(url).startsWith('data:')) return originalFetch(url, init)
      return Response.json({ data: [{ b64_json: 'aW1hZ2U=' }] })
    })
    const request = { prompt: 'prompt', params: DEFAULT_PARAMS }
    try {
      await callImageApi({ ...request, settings, inputImageDataUrls: [] })
      const editProfiles = profiles.map((profile) => profile.id === 'lyzm' ? { ...profile, selectedModel: 'gpt-image-2.5' } : profile)
      await callImageApi({ ...request, settings: { ...settings, profiles: editProfiles }, inputImageDataUrls: ['data:image/png;base64,aW1hZ2U='] })

      const requests = fetchMock.mock.calls.filter(([url]) => String(url).startsWith('https:'))
      expect(requests.map(([url]) => url)).toEqual([
        'https://llm.lyzm.xyz/v1/images/generations',
        'https://llm.lyzm.xyz/v1/images/edits',
      ])
      expect(JSON.parse(requests[0][1]?.body as string).model).toBe('gpt-image-2.6')
      const edit = requests[1][1]?.body as FormData
      expect(edit.get('model')).toBe('gpt-image-2.5')
      expect(edit.get('image[]')).toBeInstanceOf(Blob)
    } finally {
      fetchMock.mockRestore()
    }
  })

  it('keeps a single deployment profile as the default after merging JSON', () => {
    const deployed = importCustomProviderSettingsFromJson(JSON.stringify({
      profiles: [{ id: 'existing', name: 'Existing', provider: 'openai', baseUrl: 'https://example.com/v1', model: 'custom-model' }],
    }), [], { deploymentConfig: true })
    const current = normalizeSettings({ profiles: [createDefaultOpenAIProfile()] })
    const merged = mergePresetImportedSettings(current, mergeSponsorPresets(deployed, current))
    expect(merged.settings.profiles.map((profile) => profile.id)).toEqual(['existing', 'sheapi', 'lyzm'])
    expect(merged.settings.activeProfileId).toBe('existing')
  })

  it.each([
    ['https://www.sheapi.top/v1', 'gpt-image-2,gpt-image-2.5-sunburst,gpt-image-2.5-flare'],
    ['https://cf.sheapi.cc/v1', 'gpt-image-2,gpt-image-2.5-sunburst,gpt-image-2.5-flare'],
    ['https://www.sheapi.top/v1', 'gpt-image-2,gpt-image-2.5-sunburst,gpt-image-2.5-flare,gpt-image-2.6,gpt-image-2.6-flare'],
    ['https://cf.sheapi.cc/v1', 'gpt-image-2,gpt-image-2.5-sunburst,gpt-image-2.5-flare,gpt-image-2.6,gpt-image-2.6-flare'],
    ['https://www.sheapi.top/v1', 'gpt-image-2.6,gpt-image-2.6-flare,gpt-image-2.5-sunburst,gpt-image-2.5-flare,gpt-image-2'],
    ['https://cf.sheapi.cc/v1', 'gpt-image-2.6,gpt-image-2.6-flare,gpt-image-2.5-sunburst,gpt-image-2.5-flare,gpt-image-2'],
  ])('updates the shipped SheApi model list while preserving saved settings across reloads for %s: %s', (baseUrl, model) => {
    const current = normalizeSettings({
      profiles: [createDefaultOpenAIProfile({
        id: 'sheapi', baseUrl, apiKey: 'saved-key',
        model, selectedModel: 'gpt-image-2.5-flare', imageGenerationModel: 'gpt-image-2.5-sunburst',
        streamImages: true,
      })],
      activeProfileId: 'sheapi', agentImageProfileId: 'sheapi',
    })
    const previous = { customProviders: [], profiles: [{ ...current.profiles[0], apiKey: '' }] }
    const first = mergePresetImportedSettings(current, mergeSponsorPresets(null, current), { previousPresetConfig: previous })
    const second = mergePresetImportedSettings(first.settings, mergeSponsorPresets(null, first.settings), { previousPresetConfig: first.presetConfig })
    for (const result of [first, second]) {
      expect(result.settings.profiles.find((profile) => profile.id === 'sheapi')).toEqual({
        ...current.profiles[0],
        description: expect.any(String),
        model: 'gpt-image-2.6, gpt-image-2.6-sunburst, gpt-image-2.6-flare, gpt-image-2.5-sunburst, gpt-image-2.5-flare, gpt-image-2',
        imageGenerationModel: 'gpt-image-2.6',
      })
      expect(result.settings).toMatchObject({ activeProfileId: 'sheapi', agentImageProfileId: 'sheapi' })
      expect(result.presetConfig.profiles.every((profile) => profile.apiKey === '')).toBe(true)
    }
  })

  it('uses GPT Image 2.6 after upgrading a shipped profile without a selected model', () => {
    const current = normalizeSettings({
      profiles: [createDefaultOpenAIProfile({ id: 'sheapi', apiKey: 'saved-key', model: 'gpt-image-2,gpt-image-2.5-sunburst,gpt-image-2.5-flare' })],
      activeProfileId: 'sheapi',
    })
    const previous = { customProviders: [], profiles: [{ ...current.profiles[0], apiKey: '' }] }
    const merged = mergePresetImportedSettings(current, mergeSponsorPresets(null, current), { previousPresetConfig: previous })
    expect(getActiveApiProfile(merged.settings).model).toBe('gpt-image-2.6')
  })

  it.each(['https://private.example.com/v1', 'https://www.sheapi.top/v1'])('preserves saved keys, models, order and Agent references across reloads for %s', (baseUrl) => {
    const current = normalizeSettings({
      profiles: [
        createDefaultOpenAIProfile({ id: 'personal', apiKey: 'personal-test-key', model: 'personal-a,personal-b', selectedModel: 'personal-b' }),
        createDefaultOpenAIProfile({ id: 'sheapi', baseUrl, apiKey: 'private-test-key', model: 'private-model' }),
        createDefaultOpenAIProfile({ id: 'text', apiMode: 'responses', apiKey: 'text-test-key', model: 'text-model' }),
      ],
      activeProfileId: 'personal', agentApiConfigMode: 'hybrid', agentTextProfileId: 'text', agentImageProfileId: 'personal',
    })
    const deployed = { customProviders: [], profiles: [createDefaultOpenAIProfile({ id: 'deployed', isDefault: true })] }
    const first = mergePresetImportedSettings(current, mergeSponsorPresets(deployed, current))
    const second = mergePresetImportedSettings(first.settings, mergeSponsorPresets(deployed, first.settings), { previousPresetConfig: first.presetConfig })
    for (const result of [first, second]) {
      expect(result.settings.profiles.filter((profile) => ['personal', 'sheapi', 'text'].includes(profile.id))).toEqual(current.profiles)
      expect(result.settings).toMatchObject({ activeProfileId: 'personal', agentTextProfileId: 'text', agentImageProfileId: 'personal' })
    }
  })

  it('keeps deployment definitions when JSON contains the same ID', () => {
    const current = normalizeSettings({})
    const profile = createDefaultOpenAIProfile({ id: 'sheapi', baseUrl: 'https://deployment.example.com/v1' })
    const imported = mergeSponsorPresets({ customProviders: [], profiles: [profile] }, current)
    expect(imported.profiles.find((item) => item.id === 'sheapi')).toEqual({ ...profile, isDefault: true })
  })

  it('preserves a configured default and SheApi when an environment preset is removed', () => {
    const current = normalizeSettings({
      profiles: [
        createDefaultOpenAIProfile({ baseUrl: 'https://saved.example.com/v1', apiKey: 'saved-key', model: 'saved-a,saved-b', selectedModel: 'saved-b' }),
        createDefaultOpenAIProfile({ id: 'sheapi', baseUrl: 'https://private.example.com/v1', apiKey: 'private-key', model: 'private-model' }),
      ],
      activeProfileId: 'default-openai', agentImageProfileId: 'default-openai',
    })
    const deployed = {
      customProviders: [],
      profiles: [createDefaultOpenAIProfile({ baseUrl: 'https://saved.example.com/v1', isDefault: true })],
    }
    const first = mergePresetImportedSettings(current, mergeSponsorPresets(deployed, current))
    const imported = mergeSponsorPresets(null, first.settings)
    const removed = mergePresetImportedSettings(first.settings, imported, { previousPresetConfig: first.presetConfig })
    const reloaded = mergePresetImportedSettings(removed.settings, mergeSponsorPresets(null, removed.settings), { previousPresetConfig: removed.presetConfig })
    for (const result of [removed, reloaded]) {
      expect(result.settings.profiles.filter((profile) => profile.id !== 'lyzm').map((profile) => ({ ...profile, isDefault: undefined }))).toEqual(current.profiles)
      expect(result.settings.profiles.filter((profile) => profile.id === 'lyzm')).toHaveLength(1)
      expect(result.settings).toMatchObject({ activeProfileId: 'default-openai', agentImageProfileId: 'default-openai' })
      expect(result.presetConfig.profiles.every((profile) => profile.apiKey === '')).toBe(true)
    }
  })

  it('retains a working profile from the previous JSON default ID', () => {
    const previous = {
      customProviders: [],
      profiles: [createDefaultOpenAIProfile({ id: 'gpt_image_studio-default-openai', isDefault: true })],
    }
    const current = normalizeSettings({
      profiles: [{ ...previous.profiles[0], apiKey: 'saved-key' }],
      activeProfileId: 'gpt_image_studio-default-openai', agentImageProfileId: 'gpt_image_studio-default-openai',
    })
    const merged = mergePresetImportedSettings(current, mergeSponsorPresets(null, current), { previousPresetConfig: previous })
    expect(merged.settings.profiles.find((profile) => profile.id === 'gpt_image_studio-default-openai')).toEqual({ ...current.profiles[0], isDefault: undefined })
    expect(merged.settings).toMatchObject({ activeProfileId: 'gpt_image_studio-default-openai', agentImageProfileId: 'gpt_image_studio-default-openai' })
    expect(merged.settings.profiles.filter((profile) => profile.id === 'sheapi')).toHaveLength(1)
  })

  it('keeps multiple deployment profiles, their explicit default and Agent configuration', () => {
    const deployed = importCustomProviderSettingsFromJson(JSON.stringify({
      profiles: [
        { id: 'text', provider: 'openai', apiMode: 'responses', model: 'text-model' },
        { id: 'image', provider: 'openai', model: 'image-model', isDefault: true },
      ],
      agent: { apiConfigMode: 'hybrid', textProfileId: 'text', imageProfileId: 'image' },
    }), [], { deploymentConfig: true })
    const current = normalizeSettings({ profiles: [createDefaultOpenAIProfile()] })
    const imported = mergeSponsorPresets(deployed, current)
    expect(imported.profiles.map((profile) => profile.id)).toEqual(['text', 'image', 'sheapi', 'lyzm'])
    expect(imported.profiles.filter((profile) => profile.isDefault).map((profile) => profile.id)).toEqual(['image'])
    expect(imported.agent).toEqual(deployed.agent)
    const merged = mergePresetImportedSettings(current, imported)
    expect(merged.settings).toMatchObject({ activeProfileId: 'image', agentApiConfigMode: 'hybrid', agentTextProfileId: 'text', agentImageProfileId: 'image' })
  })

  it('does not register a saved custom provider profile as a new built-in', () => {
    const current = normalizeSettings({
      customProviders: [{ id: 'private', name: 'Private', submit: { path: 'images/generations' } }],
      profiles: [createDefaultOpenAIProfile({ id: 'sheapi', provider: 'private', apiKey: 'private-key' })],
      activeProfileId: 'sheapi',
    })
    const imported = mergeSponsorPresets(null, current)
    expect(imported.profiles.some((profile) => profile.id === 'sheapi')).toBe(false)
    const merged = mergePresetImportedSettings(current, imported)
    expect(merged.settings.profiles.find((profile) => profile.id === 'sheapi')).toEqual(current.profiles[0])
    expect(merged.settings.activeProfileId).toBe('sheapi')
  })

  it('respects explicitly deleted presets instead of forcing them back after merging', () => {
    const current = normalizeSettings({ profiles: [createDefaultOpenAIProfile()] })
    const merged = mergePresetImportedSettings(current, mergeSponsorPresets(null, current), { dismissedPresetProfileIds: ['sheapi'] })
    expect(merged.settings.profiles.some((profile) => profile.id === 'sheapi')).toBe(false)
  })
})
