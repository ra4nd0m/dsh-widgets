window.__ModuleLoader__.load({
  id: '@local/dsh-widgets',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'widgets'
    const SERIES_COLORS = [
      'var(--dsw-alias-state-business-primary, #5B8DEF)',
      '#E1A33B',
      '#42B487',
      '#B57BE6',
      '#E07171',
      '#53A9C9',
    ]

    const en = {
      'widget.parseError': "This widget's JSON couldn't be parsed. Showing the source block instead.",
      'widget.renderError': 'This widget could not be displayed. Showing its source block instead.',
      'common.chart': 'Chart',
      'common.table': 'Table',
      'compare.defaultTitle': 'Compare options',
      'compare.searchLabel': 'Search options',
      'compare.searchPlaceholder': 'Search options…',
      'compare.cards': 'Card view',
      'compare.table': 'Compare details',
      'compare.differencesOnly': 'Differences only',
      'compare.selectedOnly': 'Selected only',
      'compare.sortPrice': 'Sort by price',
      'compare.sortAscending': 'Price ↑',
      'compare.sortDescending': 'Price ↓',
      'compare.sortUnavailable': 'Price sorting needs numeric priceValue on every option.',
      'compare.noResults': 'No options match these filters.',
      'compare.noDifferences': 'All listed attributes are the same.',
      'compare.optionColumn': 'Option',
      'compare.select': 'Select',
      'compare.selected': 'Selected',
      'compare.recommended': 'Recommended',
      'compare.selectedOption': 'Selected: {name}',
      'compare.sendChoice': 'Send choice',
      'compare.choiceSent': 'Sent: {name}',
      'compare.choiceMessage': 'I choose {name}.',
      'compare.chooseLabel': 'Choose {name}',
      'dashboard.defaultTitle': 'Data dashboard',
      'dashboard.allData': 'All data',
      'dashboard.recentHalf': 'Recent half',
      'dashboard.total': 'Total',
      'dashboard.average': 'Average',
      'dashboard.latest': 'Latest value',
      'dashboard.series': 'Series',
      'dashboard.range': 'Range',
      'dashboard.view': 'View',
      'dashboard.chartAria': 'Bar chart of {name}',
      'dashboard.valueTitle': '{label}: {value}',
      'map.defaultTitle': 'Map & itinerary',
      'map.itinerary': 'Itinerary',
      'map.otherPlaces': 'Other places',
      'map.emptyItinerary': 'Add places from the list below.',
      'map.allIncluded': 'All places are in the itinerary.',
      'map.removeAria': 'Remove {name}',
      'map.moveUpAria': 'Move {name} up',
      'map.moveDownAria': 'Move {name} down',
      'map.addAria': 'Add {name}',
      'map.openOsmAria': 'Open {name} in OpenStreetMap',
      'map.disclaimer': 'Schematic map. Dashed lines show visit order, not roads, walking directions, or travel times.',
      'map.noteFallback': '',
      'flow.defaultTitle': 'Flow diagram',
      'callout.defaultTitle': 'Key idea',
      'plot.defaultTitle': 'Interactive chart',
      'plot.defaultSlider': 'Value',
      'plot.toggleSeries': 'Toggle {name}',
      'plot.toggleHint': 'Select a series to show or hide it.',
      'plot.omittedFrames': 'Skipped {count} keyframe(s) with a different point count.',
      'timeline.defaultTitle': 'Timeline',
      'timeline.rowColumn': 'Row',
      'timeline.phaseColumn': 'Phase',
      'timeline.durationColumn': 'Duration',
      'timeline.total': 'Total',
    }
    const ru = {
      'widget.parseError': 'Не удалось разобрать JSON виджета. Показан исходный блок.',
      'widget.renderError': 'Не удалось показать виджет. Показан исходный блок.',
      'common.chart': 'График',
      'common.table': 'Таблица',
      'compare.defaultTitle': 'Сравнение вариантов',
      'compare.searchLabel': 'Поиск вариантов',
      'compare.searchPlaceholder': 'Поиск вариантов…',
      'compare.cards': 'Карточки',
      'compare.table': 'Подробное сравнение',
      'compare.differencesOnly': 'Только различия',
      'compare.selectedOnly': 'Только выбранный',
      'compare.sortPrice': 'Сортировать по цене',
      'compare.sortAscending': 'Цена ↑',
      'compare.sortDescending': 'Цена ↓',
      'compare.sortUnavailable': 'Для сортировки по цене нужен числовой priceValue у всех вариантов.',
      'compare.noResults': 'Нет вариантов, подходящих под фильтры.',
      'compare.noDifferences': 'Все указанные характеристики совпадают.',
      'compare.optionColumn': 'Вариант',
      'compare.select': 'Выбрать',
      'compare.selected': 'Выбран',
      'compare.recommended': 'Рекомендуется',
      'compare.selectedOption': 'Выбран: {name}',
      'compare.sendChoice': 'Отправить выбор',
      'compare.choiceSent': 'Отправлено: {name}',
      'compare.choiceMessage': 'Я выбираю {name}.',
      'compare.chooseLabel': 'Выбрать {name}',
      'dashboard.defaultTitle': 'Панель данных',
      'dashboard.allData': 'Все данные',
      'dashboard.recentHalf': 'Последняя половина',
      'dashboard.total': 'Итого',
      'dashboard.average': 'Среднее',
      'dashboard.latest': 'Последнее значение',
      'dashboard.series': 'Ряд',
      'dashboard.range': 'Диапазон',
      'dashboard.view': 'Вид',
      'dashboard.chartAria': 'Столбчатая диаграмма ряда {name}',
      'dashboard.valueTitle': '{label}: {value}',
      'map.defaultTitle': 'Карта и маршрут',
      'map.itinerary': 'Маршрут',
      'map.otherPlaces': 'Другие места',
      'map.emptyItinerary': 'Добавьте места из списка ниже.',
      'map.allIncluded': 'Все места уже включены в маршрут.',
      'map.removeAria': 'Убрать {name}',
      'map.moveUpAria': 'Переместить {name} выше',
      'map.moveDownAria': 'Переместить {name} ниже',
      'map.addAria': 'Добавить {name}',
      'map.openOsmAria': 'Открыть {name} в OpenStreetMap',
      'map.disclaimer': 'Схематическая карта. Пунктир показывает порядок посещения, а не дороги, пешие маршруты или время в пути.',
      'map.noteFallback': '',
      'flow.defaultTitle': 'Схема процесса',
      'callout.defaultTitle': 'Главная мысль',
      'plot.defaultTitle': 'Интерактивный график',
      'plot.defaultSlider': 'Значение',
      'plot.toggleSeries': 'Переключить {name}',
      'plot.toggleHint': 'Нажмите на ряд, чтобы показать или скрыть его.',
      'plot.omittedFrames': 'Пропущено ключевых кадров с другим числом точек: {count}.',
      'timeline.defaultTitle': 'Хронология',
      'timeline.rowColumn': 'Ряд',
      'timeline.phaseColumn': 'Фаза',
      'timeline.durationColumn': 'Длительность',
      'timeline.total': 'Всего',
    }

    function clipString(value, max) {
      return typeof value === 'string' ? value.trim().slice(0, max) : ''
    }

    function finiteNumber(value) {
      return typeof value === 'number' && Number.isFinite(value) ? value : undefined
    }

    function parseObject(code) {
      try {
        const value = JSON.parse(String(code).trim())
        return value && typeof value === 'object' && !Array.isArray(value) ? value : null
      } catch {
        return null
      }
    }

    function parseCompare(code) {
      return normalizeCompare(parseObject(code))
    }

    function parseDashboard(code) {
      return normalizeDashboard(parseObject(code))
    }

    function parseMap(code) {
      return normalizeMap(parseObject(code))
    }

    function parseFlow(code) {
      return normalizeFlow(parseObject(code))
    }

    function parseCallout(code) {
      return normalizeCallout(parseObject(code))
    }

    function parsePlot(code) {
      return normalizePlot(parseObject(code))
    }

    function parseTimeline(code) {
      return normalizeTimeline(parseObject(code))
    }

    function normalizeCompare(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null
      const rawOptions = Array.isArray(value.options) ? value.options.slice(0, 8) : []
      const options = []
      const usedIds = new Set()
      for (let index = 0; index < rawOptions.length; index += 1) {
        const raw = rawOptions[index]
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
        const name = clipString(raw.name, 120)
        if (!name) continue
        let id = clipString(raw.id, 80) || `option-${index + 1}`
        if (usedIds.has(id)) id = `${id}-${index + 1}`
        usedIds.add(id)
        const attributes = {}
        if (raw.attributes && typeof raw.attributes === 'object' && !Array.isArray(raw.attributes)) {
          for (const [rawKey, rawValue] of Object.entries(raw.attributes).slice(0, 30)) {
            const key = clipString(rawKey, 60)
            if (!key || rawValue === null || rawValue === undefined || typeof rawValue === 'object') continue
            const text = clipString(String(rawValue), 200)
            if (text) attributes[key] = text
          }
        }
        const priceValue = finiteNumber(raw.priceValue) ?? finiteNumber(raw.price)
        const price = typeof raw.price === 'string'
          ? clipString(raw.price, 60)
          : priceValue === undefined ? '' : String(priceValue)
        options.push({
          id,
          name,
          subtitle: clipString(raw.subtitle, 200),
          price,
          priceValue,
          badge: clipString(raw.badge, 40),
          recommended: raw.recommended === true,
          attributes,
        })
      }
      if (options.length < 2) return null
      return {
        title: clipString(value.title, 160),
        description: clipString(value.description, 500),
        options,
      }
    }

    function normalizeDashboard(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null
      const rawLabels = Array.isArray(value.labels) ? value.labels.slice(0, 24) : []
      const labels = []
      for (const rawLabel of rawLabels) {
        if (typeof rawLabel !== 'string' && typeof rawLabel !== 'number') continue
        const label = clipString(String(rawLabel), 40)
        if (label) labels.push(label)
      }
      if (labels.length < 2 || labels.length !== rawLabels.length) return null
      const rawSeries = Array.isArray(value.series) ? value.series.slice(0, 4) : []
      const series = []
      for (const raw of rawSeries) {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
        const values = Array.isArray(raw.values) ? raw.values.slice(0, labels.length) : []
        if (values.length !== labels.length || !values.every(item => typeof item === 'number' && Number.isFinite(item))) continue
        series.push({ name: clipString(raw.name, 80) || `Series ${series.length + 1}`, values })
        if (series.length === 4) break
      }
      if (series.length === 0) return null
      return {
        title: clipString(value.title, 160),
        description: clipString(value.description, 500),
        unit: clipString(value.unit, 30),
        labels,
        series,
      }
    }

    function normalizeMap(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null
      const rawPlaces = Array.isArray(value.places) ? value.places.slice(0, 30) : []
      const places = []
      const usedIds = new Set()
      for (let index = 0; index < rawPlaces.length; index += 1) {
        const raw = rawPlaces[index]
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
        const name = clipString(raw.name, 120)
        const lat = finiteNumber(raw.lat)
        const lon = finiteNumber(raw.lon)
        if (!name || lat === undefined || lon === undefined) continue
        if (lat < -90 || lat > 90 || lon < -180 || lon > 180) continue
        let id = clipString(raw.id, 80) || `place-${index + 1}`
        if (usedIds.has(id)) id = `${id}-${index + 1}`
        usedIds.add(id)
        places.push({ id, name, lat, lon, note: clipString(raw.note, 240) })
      }
      if (places.length === 0) return null
      const validIds = new Set(places.map(place => place.id))
      let itinerary
      if (Array.isArray(value.itinerary)) {
        itinerary = []
        for (const rawId of value.itinerary.slice(0, 30)) {
          if (typeof rawId !== 'string') continue
          const id = rawId.trim()
          if (validIds.has(id) && !itinerary.includes(id)) itinerary.push(id)
        }
      } else {
        itinerary = places.map(place => place.id)
      }
      return {
        title: clipString(value.title, 160),
        description: clipString(value.description, 500),
        places,
        itinerary,
      }
    }

    function normalizeTone(value, fallback) {
      return ['neutral', 'brand', 'success', 'warning', 'danger'].includes(value) ? value : fallback
    }

    function normalizeFlow(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null
      const rawNodes = Array.isArray(value.nodes) ? value.nodes.slice(0, 18) : []
      const nodes = []
      const nodeIds = new Set()
      for (let index = 0; index < rawNodes.length; index += 1) {
        const raw = rawNodes[index]
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
        const title = clipString(raw.title ?? raw.label, 120)
        if (!title) continue
        let id = clipString(raw.id, 60) || `node-${index + 1}`
        if (nodeIds.has(id)) return null
        nodeIds.add(id)
        nodes.push({
          id,
          title,
          detail: clipString(raw.detail ?? raw.subtitle, 240),
          tone: normalizeTone(raw.tone, 'neutral'),
        })
      }
      if (nodes.length < 2) return null

      const placed = new Set()
      const rows = []
      if (Array.isArray(value.rows)) {
        for (const rawRow of value.rows) {
          if (!Array.isArray(rawRow)) continue
          const row = []
          for (const rawId of rawRow.slice(0, 6)) {
            if (typeof rawId !== 'string') continue
            const id = rawId.trim()
            if (!nodeIds.has(id) || placed.has(id)) continue
            placed.add(id)
            row.push(id)
          }
          if (row.length > 0) rows.push(row)
        }
      }
      const leftover = nodes.map(node => node.id).filter(id => !placed.has(id))
      for (let index = 0; index < leftover.length; index += 4) {
        rows.push(leftover.slice(index, index + 4))
      }
      if (rows.length === 0) return null

      const edges = []
      if (Array.isArray(value.edges)) {
        for (const raw of value.edges.slice(0, 24)) {
          if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
          const from = typeof raw.from === 'string' ? raw.from.trim() : ''
          const to = typeof raw.to === 'string' ? raw.to.trim() : ''
          if (from === to || !nodeIds.has(from) || !nodeIds.has(to)) continue
          edges.push({
            from,
            to,
            label: clipString(raw.label, 40),
            tone: normalizeTone(raw.tone, 'neutral'),
          })
        }
      } else {
        for (const row of rows) {
          for (let index = 0; index + 1 < row.length; index += 1) {
            edges.push({ from: row[index], to: row[index + 1], label: '', tone: 'neutral' })
          }
        }
      }

      return {
        title: clipString(value.title, 160),
        description: clipString(value.description, 500),
        rows,
        nodes,
        edges,
        caption: clipString(value.caption, 300),
      }
    }

    function normalizeCallout(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null
      const title = clipString(value.title, 120)
      const body = clipString(value.body, 1000)
      const points = []
      if (Array.isArray(value.points)) {
        for (const raw of value.points.slice(0, 8)) {
          const text = typeof raw === 'string' ? raw : raw && typeof raw === 'object' && typeof raw.text === 'string' ? raw.text : ''
          const point = clipString(text, 300)
          if (point) points.push(point)
        }
      }
      const footer = clipString(value.footer, 300)
      if (!title && !body && points.length === 0) return null
      return {
        title,
        tone: normalizeTone(value.tone, 'brand'),
        body,
        points,
        footer,
      }
    }

    function normalizePlot(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null
      const defaultTones = ['brand', 'warning', 'success', 'danger']
      const rawSeries = Array.isArray(value.series) ? value.series.slice(0, 4) : []
      const series = []
      for (let index = 0; index < rawSeries.length; index += 1) {
        const raw = rawSeries[index]
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
        series.push({
          name: clipString(raw.name, 80) || `Series ${index + 1}`,
          tone: normalizeTone(raw.tone, defaultTones[index % defaultTones.length]),
          line: ['solid', 'dashed', 'dotted'].includes(raw.line) ? raw.line : 'solid',
          markers: raw.markers !== false,
        })
      }
      if (series.length === 0) return null

      const rawMetrics = Array.isArray(value.metrics) ? value.metrics.slice(0, 6) : []
      const metrics = []
      for (const raw of rawMetrics) {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
        const label = clipString(raw.label, 60)
        if (!label) continue
        const decimals = finiteNumber(raw.decimals)
        metrics.push({
          label,
          unit: clipString(raw.unit, 12),
          decimals: decimals === undefined ? undefined : Math.max(0, Math.min(4, Math.round(decimals))),
          hint: clipString(raw.hint, 120),
        })
      }

      const rawFrames = Array.isArray(value.frames) ? value.frames.slice(0, 16) : []
      const candidates = []
      for (const raw of rawFrames) {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
        const frameValue = finiteNumber(raw.value)
        if (frameValue === undefined) continue
        const rawFrameSeries = Array.isArray(raw.series) ? raw.series : []
        if (rawFrameSeries.length !== series.length) continue
        const frameSeries = []
        const pointCounts = []
        let valid = true
        for (const rawPoints of rawFrameSeries) {
          if (!Array.isArray(rawPoints)) {
            valid = false
            break
          }
          const points = []
          for (const rawPoint of rawPoints.slice(0, 60)) {
            if (!Array.isArray(rawPoint) || rawPoint.length < 2) {
              valid = false
              break
            }
            const x = finiteNumber(rawPoint[0])
            const y = finiteNumber(rawPoint[1])
            if (x === undefined || y === undefined) {
              valid = false
              break
            }
            points.push([x, y])
          }
          if (!valid || points.length === 0) {
            valid = false
            break
          }
          frameSeries.push(points)
          pointCounts.push(points.length)
        }
        if (!valid) continue

        let frameMetrics = []
        if (metrics.length > 0) {
          const rawFrameMetrics = Array.isArray(raw.metrics) ? raw.metrics : []
          if (rawFrameMetrics.length < metrics.length) continue
          let metricsValid = true
          for (let index = 0; index < metrics.length; index += 1) {
            const metricValue = finiteNumber(rawFrameMetrics[index])
            if (metricValue === undefined) {
              metricsValid = false
              break
            }
            frameMetrics.push(metricValue)
          }
          if (!metricsValid) continue
        }

        const candidate = {
          value: frameValue,
          series: frameSeries,
          metrics: frameMetrics,
          signature: pointCounts.join('x'),
        }
        const existing = candidates.findIndex(frame => frame.value === frameValue)
        if (existing >= 0) candidates[existing] = candidate
        else candidates.push(candidate)
      }
      if (candidates.length < 2) return null
      const signatureCounts = new Map()
      for (const candidate of candidates) {
        signatureCounts.set(candidate.signature, (signatureCounts.get(candidate.signature) || 0) + 1)
      }
      let bestSignature = candidates[0].signature
      let bestCount = 0
      for (const candidate of candidates) {
        const count = signatureCounts.get(candidate.signature) || 0
        if (count > bestCount) {
          bestSignature = candidate.signature
          bestCount = count
        }
      }
      const frames = candidates
        .filter(candidate => candidate.signature === bestSignature)
        .map(candidate => ({ value: candidate.value, series: candidate.series, metrics: candidate.metrics }))
      if (frames.length < 2) return null
      frames.sort((left, right) => left.value - right.value)
      const omittedFrames = candidates.length - frames.length

      const rawSlider = value.slider && typeof value.slider === 'object' && !Array.isArray(value.slider) ? value.slider : {}
      const frameMin = frames[0].value
      const frameMax = frames[frames.length - 1].value
      let min = finiteNumber(rawSlider.min)
      let max = finiteNumber(rawSlider.max)
      if (min === undefined) min = frameMin
      if (max === undefined) max = frameMax
      min = Math.max(min, frameMin)
      max = Math.min(max, frameMax)
      if (!(min < max)) {
        min = frameMin
        max = frameMax
      }
      const rawStep = finiteNumber(rawSlider.step)
      const step = rawStep !== undefined && rawStep > 0 ? rawStep : (max - min) / 100
      let sliderValue = finiteNumber(rawSlider.value)
      if (sliderValue === undefined) sliderValue = (min + max) / 2
      sliderValue = Math.max(min, Math.min(max, sliderValue))
      const sliderDecimals = finiteNumber(rawSlider.decimals)

      return {
        title: clipString(value.title, 160),
        description: clipString(value.description, 500),
        xLabel: clipString(value.xLabel ?? value.xAxis, 60),
        yLabel: clipString(value.yLabel ?? value.yAxis, 60),
        smooth: value.smooth === true,
        caption: clipString(value.caption, 300),
        omittedFrames,
        series,
        metrics,
        frames,
        slider: {
          label: clipString(rawSlider.label, 80),
          unit: clipString(rawSlider.unit, 12),
          decimals: sliderDecimals === undefined ? undefined : Math.max(0, Math.min(4, Math.round(sliderDecimals))),
          min,
          max,
          step,
          value: sliderValue,
        },
      }
    }

    function normalizeTimeline(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null
      const rawRows = Array.isArray(value.rows) ? value.rows.slice(0, 5) : []
      const rows = []
      for (const raw of rawRows) {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
        const label = clipString(raw.label, 80)
        if (!label) continue
        const rawSegments = Array.isArray(raw.segments) ? raw.segments.slice(0, 8) : []
        const segments = []
        for (const rawSegment of rawSegments) {
          if (!rawSegment || typeof rawSegment !== 'object' || Array.isArray(rawSegment)) continue
          const duration = finiteNumber(rawSegment.duration)
          if (duration === undefined || duration <= 0) continue
          segments.push({
            label: clipString(rawSegment.label, 60),
            duration,
            tone: normalizeTone(rawSegment.tone, 'neutral'),
          })
        }
        if (segments.length > 0) rows.push({ label, note: clipString(raw.note, 160), segments })
      }
      if (rows.length === 0) return null

      const rawMetrics = Array.isArray(value.metrics) ? value.metrics.slice(0, 6) : []
      const metrics = []
      for (const raw of rawMetrics) {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
        const label = clipString(raw.label, 60)
        const rawValue = raw.value
        let text = typeof rawValue === 'number' && Number.isFinite(rawValue)
          ? formatNumber(rawValue)
          : clipString(String(rawValue ?? ''), 80)
        if (!label || !text) continue
        const unit = clipString(raw.unit, 12)
        if (unit && !text.endsWith(unit)) text = appendUnit(text, unit)
        metrics.push({ label, value: text, hint: clipString(raw.hint, 120) })
      }

      return {
        title: clipString(value.title, 160),
        description: clipString(value.description, 500),
        caption: clipString(value.caption, 300),
        rows,
        metrics,
      }
    }

    function plotSample(data, value) {
      const frames = data.frames
      const clamped = Math.max(frames[0].value, Math.min(frames[frames.length - 1].value, value))
      let index = 0
      while (index + 1 < frames.length && frames[index + 1].value <= clamped) index += 1
      const lower = frames[index]
      const upper = frames[Math.min(index + 1, frames.length - 1)]
      const span = upper.value - lower.value || 1
      const t = Math.max(0, Math.min(1, (clamped - lower.value) / span))
      const series = lower.series.map((points, seriesIndex) => points.map((point, pointIndex) => {
        const other = upper.series[seriesIndex][pointIndex]
        return [
          point[0] + (other[0] - point[0]) * t,
          point[1] + (other[1] - point[1]) * t,
        ]
      }))
      const metrics = lower.metrics.map((metric, metricIndex) => metric + ((upper.metrics[metricIndex] ?? metric) - metric) * t)
      return { value: clamped, series, metrics }
    }

    function timelineLayout(data) {
      const totals = data.rows.map(row => row.segments.reduce((sum, segment) => sum + segment.duration, 0))
      const maxTotal = Math.max(...totals, 1)
      return {
        maxTotal,
        rows: data.rows.map((row, index) => ({
          ...row,
          total: totals[index],
          widthPercent: totals[index] / maxTotal * 100,
        })),
      }
    }

    function plotBounds(data) {
      let minX = Infinity
      let maxX = -Infinity
      let minY = Infinity
      let maxY = -Infinity
      for (const frame of data.frames) {
        for (const points of frame.series) {
          for (const point of points) {
            if (point[0] < minX) minX = point[0]
            if (point[0] > maxX) maxX = point[0]
            if (point[1] < minY) minY = point[1]
            if (point[1] > maxY) maxY = point[1]
          }
        }
      }
      if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
        return { minX: 0, maxX: 1, minY: 0, maxY: 1 }
      }
      if (maxX - minX < 1e-9) {
        minX -= 1
        maxX += 1
      }
      if (maxY - minY < 1e-9) {
        minY -= 1
        maxY += 1
      }
      const padX = (maxX - minX) * 0.06
      const padY = (maxY - minY) * 0.08
      return { minX: minX - padX, maxX: maxX + padX, minY: minY - padY, maxY: maxY + padY }
    }

    function plotTicks(min, max, target = 4) {
      const span = max - min
      if (!(span > 0)) return [min]
      const rough = span / Math.max(1, target)
      const magnitude = 10 ** Math.floor(Math.log10(rough))
      const residual = rough / magnitude
      const step = residual <= 1
        ? magnitude
        : residual <= 2
          ? 2 * magnitude
          : residual <= 2.5
            ? 2.5 * magnitude
            : residual <= 5
              ? 5 * magnitude
              : 10 * magnitude
      const start = Math.ceil((min - step * 1e-9) / step) * step
      const ticks = []
      for (let value = start; value <= max + step * 1e-9; value += step) {
        ticks.push(Number(value.toFixed(10)))
        if (ticks.length > 20) break
      }
      if (ticks.length === 0) ticks.push(Number(min.toFixed(10)))
      return ticks
    }

    function compareAttributeKeys(options) {
      const keys = []
      const seen = new Set()
      for (const option of options) {
        for (const key of Object.keys(option.attributes ?? {})) {
          if (!seen.has(key)) {
            seen.add(key)
            keys.push(key)
          }
        }
      }
      return keys
    }

    function differingAttributeKeys(options) {
      return compareAttributeKeys(options).filter(key => {
        const values = options.map(option => String(option.attributes?.[key] ?? '').trim().toLocaleLowerCase())
        return values.some(value => value !== values[0])
      })
    }

    function compareVisibleOptions(options, state) {
      const query = String(state.query ?? '').toLocaleLowerCase().trim()
      let list = options.filter(option => {
        if (state.selectedOnly && option.id !== state.selectedId) return false
        if (query) {
          const haystack = `${option.name} ${option.subtitle} ${option.price} ${option.badge} ${Object.entries(option.attributes).map(([key, value]) => `${key} ${value}`).join(' ')}`.toLocaleLowerCase()
          if (!haystack.includes(query)) return false
        }
        return true
      })
      if (state.sortMode === 'asc') list = [...list].sort((left, right) => (left.priceValue ?? Infinity) - (right.priceValue ?? Infinity))
      else if (state.sortMode === 'desc') list = [...list].sort((left, right) => (right.priceValue ?? Infinity) - (left.priceValue ?? Infinity))
      return list
    }

    function dashboardWindow(data, range) {
      const length = data.labels.length
      const start = range === 'half' ? length - Math.ceil(length / 2) : 0
      return {
        labels: data.labels.slice(start),
        series: data.series.map(series => ({ name: series.name, values: series.values.slice(start) })),
      }
    }

    function summarizeNumbers(values) {
      const total = values.reduce((sum, value) => sum + value, 0)
      return {
        total,
        average: values.length === 0 ? 0 : total / values.length,
        latest: values.length === 0 ? 0 : values[values.length - 1],
      }
    }

    function formatNumber(value) {
      try {
        return new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(value)
      } catch {
        return String(value)
      }
    }

    function formatMetric(value, unit) {
      const text = formatNumber(value)
      if (!unit) return text
      if (unit === '%') return `${text}%`
      if (/^[$€£¥]/.test(unit)) return `${unit}${text}`
      return `${text} ${unit}`
    }

    function appendUnit(text, unit) {
      if (!unit) return text
      if (unit === '%' || unit === '×' || unit === '°') return `${text}${unit}`
      return `${text} ${unit}`
    }

    function formatPlotValue(value, unit, decimals) {
      let text
      if (typeof decimals === 'number') {
        const digits = Math.max(0, Math.min(4, Math.round(decimals)))
        try {
          text = value.toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits })
        } catch {
          text = value.toFixed(digits)
        }
      } else {
        text = formatNumber(value)
      }
      return appendUnit(text, unit)
    }

    function moveItem(items, index, delta) {
      const target = index + delta
      if (index < 0 || index >= items.length || target < 0 || target >= items.length) return items
      const next = [...items]
      const value = next[index]
      next[index] = next[target]
      next[target] = value
      return next
    }

    function mapProjection(places) {
      const width = 640
      const height = 360
      const pad = 38
      const lats = places.map(place => place.lat)
      const lons = places.map(place => place.lon)
      let minLat = Math.min(...lats)
      let maxLat = Math.max(...lats)
      let minLon = Math.min(...lons)
      let maxLon = Math.max(...lons)
      if (maxLat - minLat < 1e-6) {
        minLat -= 0.005
        maxLat += 0.005
      }
      if (maxLon - minLon < 1e-6) {
        minLon -= 0.005
        maxLon += 0.005
      }
      const cos = Math.max(0.25, Math.cos(((minLat + maxLat) / 2) * Math.PI / 180))
      const lonSpan = (maxLon - minLon) * cos
      const latSpan = maxLat - minLat
      const scale = Math.min((width - pad * 2) / lonSpan, (height - pad * 2) / latSpan)
      const centerLon = (minLon + maxLon) / 2
      const centerLat = (minLat + maxLat) / 2
      return {
        width,
        height,
        points: places.map(place => ({
          id: place.id,
          x: width / 2 + (place.lon - centerLon) * cos * scale,
          y: height / 2 - (place.lat - centerLat) * scale,
        })),
      }
    }

    function arrowHead(endX, endY, dx, dy) {
      const length = Math.hypot(dx, dy) || 1
      const ux = dx / length
      const uy = dy / length
      const px = -uy
      const py = ux
      const baseX = endX - ux * 8
      const baseY = endY - uy * 8
      return `${endX},${endY} ${baseX + px * 3.5},${baseY + py * 3.5} ${baseX - px * 3.5},${baseY - py * 3.5}`
    }

    function roundedPath(points, radius = 8) {
      if (!Array.isArray(points) || points.length < 2) return ''
      let path = `M ${points[0][0]} ${points[0][1]}`
      for (let index = 1; index < points.length - 1; index += 1) {
        const [previousX, previousY] = points[index - 1]
        const [x, y] = points[index]
        const [nextX, nextY] = points[index + 1]
        const incoming = Math.hypot(x - previousX, y - previousY)
        const outgoing = Math.hypot(nextX - x, nextY - y)
        if (incoming < 0.001 || outgoing < 0.001) {
          path += ` L ${x} ${y}`
          continue
        }
        const corner = Math.min(radius, incoming / 2, outgoing / 2)
        const incomingX = (x - previousX) / incoming
        const incomingY = (y - previousY) / incoming
        const outgoingX = (nextX - x) / outgoing
        const outgoingY = (nextY - y) / outgoing
        path += ` L ${x - incomingX * corner} ${y - incomingY * corner} Q ${x} ${y} ${x + outgoingX * corner} ${y + outgoingY * corner}`
      }
      const [lastX, lastY] = points[points.length - 1]
      return `${path} L ${lastX} ${lastY}`
    }

    function smoothPath(points) {
      if (!Array.isArray(points) || points.length === 0) return ''
      if (points.length === 1) return `M ${points[0][0]} ${points[0][1]}`
      let path = `M ${points[0][0]} ${points[0][1]}`
      for (let index = 0; index < points.length - 1; index += 1) {
        const previous = points[Math.max(0, index - 1)]
        const start = points[index]
        const end = points[index + 1]
        const next = points[Math.min(points.length - 1, index + 2)]
        const control1X = start[0] + (end[0] - previous[0]) / 6
        const control1Y = start[1] + (end[1] - previous[1]) / 6
        const control2X = end[0] - (next[0] - start[0]) / 6
        const control2Y = end[1] - (next[1] - start[1]) / 6
        path += ` C ${control1X} ${control1Y}, ${control2X} ${control2Y}, ${end[0]} ${end[1]}`
      }
      return path
    }

    function flowLayout(data) {
      const width = 800
      const padX = 24
      const padY = 50
      const gapX = 24
      const rowGap = 46
      const nodeWidthMax = 260
      const nodeHeight = 88
      const positions = new Map()

      const detourCounts = data.rows.map(() => 0)
      for (const edge of data.edges) {
        const fromRow = data.rows.findIndex(row => row.includes(edge.from))
        const toRow = data.rows.findIndex(row => row.includes(edge.to))
        if (fromRow < 0 || fromRow !== toRow) continue
        const fromCol = data.rows[fromRow].indexOf(edge.from)
        const toCol = data.rows[fromRow].indexOf(edge.to)
        if (toCol !== fromCol + 1) detourCounts[fromRow] += 1
      }

      let cursorY = padY
      data.rows.forEach((row, rowIndex) => {
        const count = row.length
        const available = width - padX * 2 - gapX * Math.max(0, count - 1)
        const nodeWidth = count > 0 ? Math.min(nodeWidthMax, available / count) : nodeWidthMax
        const totalWidth = nodeWidth * count + gapX * Math.max(0, count - 1)
        const startX = (width - totalWidth) / 2
        row.forEach((nodeId, col) => {
          positions.set(nodeId, {
            id: nodeId,
            row: rowIndex,
            col,
            x: startX + col * (nodeWidth + gapX),
            y: cursorY,
            w: nodeWidth,
            h: nodeHeight,
          })
        })
        cursorY += nodeHeight
        if (rowIndex < data.rows.length - 1) cursorY += rowGap
        if (detourCounts[rowIndex] > 0) cursorY += 34 + (detourCounts[rowIndex] - 1) * 16
      })

      const height = cursorY + padY
      const lanes = data.rows.map(() => 0)
      const edges = []
      for (const edge of data.edges) {
        const from = positions.get(edge.from)
        const to = positions.get(edge.to)
        if (!from || !to || edge.from === edge.to) continue
        const sourceX = from.x + from.w / 2
        const sourceY = from.y + from.h / 2
        const targetX = to.x + to.w / 2

        if (from.row === to.row) {
          if (to.col === from.col + 1) {
            const startX = from.x + from.w
            const endX = to.x
            edges.push({
              ...edge,
              path: `M ${startX} ${sourceY} L ${endX} ${sourceY}`,
              labelX: (startX + endX) / 2,
              labelY: sourceY - 9,
              arrow: arrowHead(endX, sourceY, 1, 0),
            })
          } else {
            const lane = lanes[from.row]
            lanes[from.row] += 1
            const drop = 24 + lane * 16
            const startY = from.y + from.h
            const endY = to.y + to.h
            const laneY = Math.max(startY, endY) + drop
            const direction = targetX >= sourceX ? 1 : -1
            const radius = 8
            const path = Math.abs(targetX - sourceX) < 1
              ? `M ${sourceX} ${startY} L ${targetX} ${endY}`
              : `M ${sourceX} ${startY} L ${sourceX} ${laneY - radius} Q ${sourceX} ${laneY} ${sourceX + direction * radius} ${laneY} L ${targetX - direction * radius} ${laneY} Q ${targetX} ${laneY} ${targetX} ${laneY - radius} L ${targetX} ${endY}`
            edges.push({
              ...edge,
              path,
              labelX: (sourceX + targetX) / 2,
              labelY: laneY + 15,
              arrow: arrowHead(targetX, endY, 0, -1),
            })
          }
        } else if (to.row < from.row) {
          const side = (sourceX + targetX) / 2 < width / 2 ? 'left' : 'right'
          const laneX = side === 'left' ? 10 : width - 10
          const startY = from.y + from.h
          const bottomY = startY + 18
          const topY = to.y - 18
          const endY = to.y
          edges.push({
            ...edge,
            path: roundedPath([
              [sourceX, startY],
              [sourceX, bottomY],
              [laneX, bottomY],
              [laneX, topY],
              [targetX, topY],
              [targetX, endY],
            ]),
            labelX: (laneX + targetX) / 2,
            labelY: topY - 8,
            arrow: arrowHead(targetX, endY, 0, 1),
          })
        } else {
          const startY = from.y + from.h
          const endY = to.y
          const deltaY = endY - startY
          const control1Y = startY + deltaY * 0.5
          const control2Y = endY - deltaY * 0.5
          edges.push({
            ...edge,
            path: `M ${sourceX} ${startY} C ${sourceX} ${control1Y}, ${targetX} ${control2Y}, ${targetX} ${endY}`,
            labelX: (sourceX + targetX) / 2,
            labelY: (startY + endY) / 2 - 6,
            arrow: arrowHead(targetX, endY, 0, endY - control2Y),
          })
        }
      }

      return {
        width,
        height,
        nodes: data.nodes
          .map(node => positions.has(node.id) ? { node, ...positions.get(node.id) } : null)
          .filter(Boolean),
        edges,
      }
    }

    function fallbackTranslate(key, variables = {}) {
      const template = en[key] ?? key
      return String(template).replace(/\{(\w+)\}/g, (_, name) => variables[name] === undefined ? '' : String(variables[name]))
    }

    const COLORS = {
      border: 'var(--dsw-alias-border-l1)',
      borderStrong: 'var(--dsw-alias-border-l2)',
      primary: 'var(--dsw-alias-label-primary)',
      secondary: 'var(--dsw-alias-label-secondary)',
      tertiary: 'var(--dsw-alias-label-tertiary)',
      layer1: 'var(--dsw-alias-bg-layer-1)',
      layer2: 'var(--dsw-alias-bg-layer-2)',
      base: 'var(--dsw-alias-bg-base)',
      accent: 'var(--dsw-alias-brand-primary)',
      accentWash: 'color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent)',
      success: 'var(--dsw-alias-state-success-primary)',
      warn: 'var(--dsw-alias-state-warn-primary)',
      error: 'var(--dsw-alias-state-error-primary)',
    }

    const TONE_STYLES = {
      neutral: {
        nodeFill: COLORS.layer2,
        nodeStroke: COLORS.borderStrong,
        edge: COLORS.secondary,
        accent: COLORS.primary,
        wash: COLORS.layer2,
        highlight: 'var(--dsw-alias-interactive-bg-hover)',
        border: COLORS.border,
      },
      brand: {
        nodeFill: 'color-mix(in srgb, var(--dsw-alias-state-business-primary, #5B8DEF) 8%, transparent)',
        nodeStroke: 'color-mix(in srgb, var(--dsw-alias-state-business-primary, #5B8DEF) 42%, transparent)',
        edge: 'var(--dsw-alias-state-business-primary, #5B8DEF)',
        accent: 'var(--dsw-alias-state-business-primary, #5B8DEF)',
        wash: 'color-mix(in srgb, var(--dsw-alias-state-business-primary, #5B8DEF) 7%, transparent)',
        highlight: 'color-mix(in srgb, var(--dsw-alias-state-business-primary, #5B8DEF) 15%, transparent)',
        border: 'color-mix(in srgb, var(--dsw-alias-state-business-primary, #5B8DEF) 32%, transparent)',
      },
      success: {
        nodeFill: 'color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, transparent)',
        nodeStroke: 'color-mix(in srgb, var(--dsw-alias-state-success-primary) 42%, transparent)',
        edge: COLORS.success,
        accent: COLORS.success,
        wash: 'color-mix(in srgb, var(--dsw-alias-state-success-primary) 7%, transparent)',
        highlight: 'color-mix(in srgb, var(--dsw-alias-state-success-primary) 15%, transparent)',
        border: 'color-mix(in srgb, var(--dsw-alias-state-success-primary) 32%, transparent)',
      },
      warning: {
        nodeFill: 'color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent)',
        nodeStroke: 'color-mix(in srgb, var(--dsw-alias-state-warn-primary) 42%, transparent)',
        edge: COLORS.warn,
        accent: COLORS.warn,
        wash: 'color-mix(in srgb, var(--dsw-alias-state-warn-primary) 7%, transparent)',
        highlight: 'color-mix(in srgb, var(--dsw-alias-state-warn-primary) 15%, transparent)',
        border: 'color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, transparent)',
      },
      danger: {
        nodeFill: 'color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent)',
        nodeStroke: 'color-mix(in srgb, var(--dsw-alias-state-error-primary) 42%, transparent)',
        edge: COLORS.error,
        accent: COLORS.error,
        wash: 'color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent)',
        highlight: 'color-mix(in srgb, var(--dsw-alias-state-error-primary) 15%, transparent)',
        border: 'color-mix(in srgb, var(--dsw-alias-state-error-primary) 32%, transparent)',
      },
    }

    const TIMELINE_TONE_STYLES = {
      neutral: { background: '#5D6773', text: '#FFFFFF' },
      brand: { background: '#4F82D0', text: '#FFFFFF' },
      success: { background: '#2F8F67', text: '#FFFFFF' },
      warning: { background: '#A36B1F', text: '#FFFFFF' },
      danger: { background: '#B15454', text: '#FFFFFF' },
    }

    const visuallyHiddenStyle = {
      position: 'absolute',
      width: 1,
      height: 1,
      padding: 0,
      margin: -1,
      overflow: 'hidden',
      clip: 'rect(0, 0, 0, 0)',
      whiteSpace: 'nowrap',
      border: 0,
    }

    const textInputStyle = {
      boxSizing: 'border-box',
      width: '100%',
      padding: '5px 9px',
      border: `1px solid ${COLORS.borderStrong}`,
      borderRadius: 8,
      background: COLORS.base,
      color: COLORS.primary,
      font: 'inherit',
      fontSize: 12,
      lineHeight: '18px',
    }

    function ControlButton({ children, onClick, active = false, primary = false, disabled = false, title, ariaLabel, ariaPressed, small = false, style }) {
      const [hovered, setHovered] = React.useState(false)
      const background = primary
        ? 'var(--dsw-alias-state-business-primary, #5B8DEF)'
        : active
          ? COLORS.accentWash
          : hovered && !disabled ? 'var(--dsw-alias-interactive-bg-hover)' : 'transparent'
      return h('button', {
        type: 'button',
        onClick,
        disabled,
        title,
        'aria-label': ariaLabel,
        'aria-pressed': ariaPressed,
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => setHovered(false),
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          padding: small ? '2px 6px' : '4px 9px',
          border: primary ? '1px solid transparent' : `1px solid ${active ? COLORS.accent : COLORS.borderStrong}`,
          borderRadius: 8,
          background,
          color: primary ? '#fff' : active ? COLORS.primary : COLORS.secondary,
          font: 'inherit',
          fontSize: small ? 11 : 12,
          lineHeight: '18px',
          fontWeight: active || primary ? 550 : 400,
          opacity: disabled ? 0.42 : 1,
          cursor: disabled ? 'not-allowed' : 'pointer',
          whiteSpace: 'nowrap',
          ...style,
        },
      }, children)
    }

    function WidgetMark({ kind }) {
      if (kind === 'compare') {
        return h('svg', { viewBox: '0 0 18 18', width: 18, height: 18, fill: 'none', 'aria-hidden': true, style: { flex: 'none' } }, [
          h('rect', { key: 'a', x: 2.5, y: 3, width: 5.5, height: 12, rx: 1.7, stroke: 'currentColor', strokeWidth: 1.3 }),
          h('rect', { key: 'b', x: 10, y: 3, width: 5.5, height: 12, rx: 1.7, stroke: 'currentColor', strokeWidth: 1.3 }),
          h('path', { key: 'c', d: 'M11.9 6.8H13.6M11.9 9H13.6M4.4 6.8H6.1M4.4 9H6.1', stroke: 'currentColor', strokeWidth: 1.1, strokeLinecap: 'round' }),
        ])
      }
      if (kind === 'dashboard') {
        return h('svg', { viewBox: '0 0 18 18', width: 18, height: 18, fill: 'none', 'aria-hidden': true, style: { flex: 'none' } }, [
          h('path', { key: 'axis', d: 'M3 14.5H15.5', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
          h('rect', { key: 'a', x: 4.2, y: 8.2, width: 2.4, height: 5, rx: 0.8, fill: 'currentColor' }),
          h('rect', { key: 'b', x: 8, y: 5, width: 2.4, height: 8.2, rx: 0.8, fill: 'currentColor' }),
          h('rect', { key: 'c', x: 11.8, y: 2.8, width: 2.4, height: 10.4, rx: 0.8, fill: 'currentColor' }),
        ])
      }
      if (kind === 'flow') {
        return h('svg', { viewBox: '0 0 18 18', width: 18, height: 18, fill: 'none', 'aria-hidden': true, style: { flex: 'none' } }, [
          h('rect', { key: 'a', x: 1.4, y: 6.5, width: 4.4, height: 5, rx: 1.3, stroke: 'currentColor', strokeWidth: 1.25 }),
          h('rect', { key: 'b', x: 6.8, y: 6.5, width: 4.4, height: 5, rx: 1.3, stroke: 'currentColor', strokeWidth: 1.25 }),
          h('rect', { key: 'c', x: 12.2, y: 6.5, width: 4.4, height: 5, rx: 1.3, stroke: 'currentColor', strokeWidth: 1.25 }),
          h('path', { key: 'arrows', d: 'M5.8 9h1M11.2 9h1', stroke: 'currentColor', strokeWidth: 1.1, strokeLinecap: 'round' }),
        ])
      }
      if (kind === 'callout') {
        return h('svg', { viewBox: '0 0 18 18', width: 18, height: 18, fill: 'none', 'aria-hidden': true, style: { flex: 'none' } }, [
          h('rect', { key: 'box', x: 1.5, y: 2.5, width: 15, height: 10.8, rx: 3, stroke: 'currentColor', strokeWidth: 1.25 }),
          h('path', { key: 'tail', d: 'M5.4 13.3 4.3 16.4 8.6 13.3', stroke: 'currentColor', strokeWidth: 1.25, strokeLinejoin: 'round' }),
          h('path', { key: 'lines', d: 'M5.2 6.3h7.6M5.2 9.2h5.4', stroke: 'currentColor', strokeWidth: 1.1, strokeLinecap: 'round' }),
        ])
      }
      if (kind === 'plot') {
        return h('svg', { viewBox: '0 0 18 18', width: 18, height: 18, fill: 'none', 'aria-hidden': true, style: { flex: 'none' } }, [
          h('path', { key: 'axis', d: 'M3 3V14.5H15.5', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }),
          h('path', { key: 'curve', d: 'M4.3 12.2C6.2 6.2 9.2 5.4 11.2 8.1C12.4 9.7 13.4 7.8 14.4 4.2', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round' }),
          h('circle', { key: 'dot', cx: 14.4, cy: 4.2, r: 1.55, fill: 'currentColor' }),
        ])
      }
      if (kind === 'timeline') {
        return h('svg', { viewBox: '0 0 18 18', width: 18, height: 18, fill: 'none', 'aria-hidden': true, style: { flex: 'none' } }, [
          h('rect', { key: 'a', x: 2, y: 4, width: 14, height: 2.8, rx: 1.2, fill: 'currentColor', opacity: 0.55 }),
          h('rect', { key: 'b', x: 2, y: 8, width: 9, height: 2.8, rx: 1.2, fill: 'currentColor' }),
          h('rect', { key: 'c', x: 2, y: 12, width: 12, height: 2.8, rx: 1.2, fill: 'currentColor', opacity: 0.75 }),
        ])
      }
      return h('svg', { viewBox: '0 0 18 18', width: 18, height: 18, fill: 'none', 'aria-hidden': true, style: { flex: 'none' } }, [
        h('path', { key: 'pin', d: 'M9 16C9 16 14 10.7 14 6.7A5 5 0 0 0 4 6.7C4 10.7 9 16 9 16Z', stroke: 'currentColor', strokeWidth: 1.3, strokeLinejoin: 'round' }),
        h('circle', { key: 'dot', cx: 9, cy: 6.7, r: 1.55, fill: 'currentColor' }),
      ])
    }

    function WidgetShell({ kind, title, description, t, children }) {
      const heading = title || t(kind === 'dashboard' ? 'dashboard.defaultTitle' : kind === 'map' ? 'map.defaultTitle' : kind === 'flow' ? 'flow.defaultTitle' : kind === 'callout' ? 'callout.defaultTitle' : kind === 'plot' ? 'plot.defaultTitle' : kind === 'timeline' ? 'timeline.defaultTitle' : 'compare.defaultTitle')
      return h('div', {
        style: {
          margin: '8px 0',
          border: `1px solid ${COLORS.border}`,
          borderRadius: 12,
          background: COLORS.layer1,
          color: COLORS.primary,
          overflow: 'hidden',
          boxSizing: 'border-box',
          minWidth: 0,
          maxWidth: '100%',
          fontFamily: 'inherit',
          fontSize: 12,
          lineHeight: '18px',
        },
      }, [
        h('div', { key: 'head', style: { display: 'flex', alignItems: 'flex-start', gap: 8, padding: '11px 14px', borderBottom: `1px solid ${COLORS.border}` } }, [
          h('span', { key: 'mark', style: { display: 'inline-flex', color: 'var(--dsw-alias-state-business-primary, currentColor)', paddingTop: 1 } }, h(WidgetMark, { kind })),
          h('div', { key: 'text', style: { minWidth: 0, flex: '1 1 auto' } }, [
            h('div', { key: 'title', style: { fontSize: 14, lineHeight: '20px', fontWeight: 600, color: COLORS.primary, overflowWrap: 'anywhere' } }, heading),
            description ? h('div', { key: 'desc', style: { marginTop: 2, color: COLORS.secondary, fontSize: 12, lineHeight: '17px', overflowWrap: 'anywhere' } }, description) : null,
          ]),
        ]),
        h('div', { key: 'body', style: { padding: '12px 14px' } }, children),
      ])
    }

    function CheckLabel({ checked, onChange, disabled, children }) {
      return h('label', {
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          color: disabled ? COLORS.tertiary : COLORS.secondary,
          opacity: disabled ? 0.65 : 1,
          cursor: disabled ? 'not-allowed' : 'pointer',
          fontSize: 12,
          lineHeight: '18px',
          whiteSpace: 'nowrap',
        },
      }, h('input', {
        type: 'checkbox',
        checked: Boolean(checked),
        onChange: event => onChange(event.target.checked),
        disabled,
        style: { margin: 0, accentColor: COLORS.accent },
      }), children)
    }

    function CompareWidget({ data, t, inputActions }) {
      const [view, setView] = React.useState('cards')
      const [query, setQuery] = React.useState('')
      const [differencesOnly, setDifferencesOnly] = React.useState(false)
      const [selectedOnly, setSelectedOnly] = React.useState(false)
      const [sortMode, setSortMode] = React.useState('none')
      const [selectedId, setSelectedId] = React.useState(null)
      const [hoveredId, setHoveredId] = React.useState(null)
      const [sentName, setSentName] = React.useState(null)
      const optionById = new Map(data.options.map(option => [option.id, option]))
      const selectedOption = selectedId === null ? null : optionById.get(selectedId) ?? null
      const allKeys = compareAttributeKeys(data.options)
      const differenceKeys = differingAttributeKeys(data.options)
      const displayedKeys = differencesOnly ? differenceKeys : allKeys
      const sortAvailable = data.options.every(option => option.priceValue !== undefined)
      const visibleOptions = compareVisibleOptions(data.options, {
        query,
        selectedOnly: selectedOnly && selectedId !== null,
        selectedId,
        sortMode: sortAvailable ? sortMode : 'none',
      })

      const selectOption = id => {
        setSelectedId(id)
        setSentName(null)
      }

      const cycleSort = () => {
        if (!sortAvailable) return
        setSortMode(mode => mode === 'none' ? 'asc' : mode === 'asc' ? 'desc' : 'none')
      }

      const sendChoice = () => {
        if (!selectedOption || !inputActions || typeof inputActions.setDraft !== 'function') return
        const message = t('compare.choiceMessage', { name: selectedOption.name })
        inputActions.setDraft(message)
        Promise.resolve().then(() => {
          if (typeof inputActions.submit === 'function') inputActions.submit()
        })
        setSentName(selectedOption.name)
      }

      const controls = h('div', { key: 'controls', style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' } }, [
        h(ControlButton, { key: 'cards', active: view === 'cards', onClick: () => setView('cards'), ariaPressed: view === 'cards' }, t('compare.cards')),
        h(ControlButton, { key: 'table', active: view === 'table', onClick: () => setView('table'), ariaPressed: view === 'table' }, t('compare.table')),
        h(CheckLabel, { key: 'diff', checked: differencesOnly, onChange: setDifferencesOnly }, t('compare.differencesOnly')),
        h(CheckLabel, { key: 'only', checked: selectedOnly, onChange: setSelectedOnly, disabled: selectedOption === null }, t('compare.selectedOnly')),
        h(ControlButton, {
          key: 'sort',
          active: sortMode !== 'none',
          disabled: !sortAvailable,
          onClick: cycleSort,
          title: sortAvailable ? t('compare.sortPrice') : t('compare.sortUnavailable'),
        }, sortMode === 'asc' ? t('compare.sortAscending') : sortMode === 'desc' ? t('compare.sortDescending') : t('compare.sortPrice')),
      ])

      const emptyNotice = h('div', { key: 'empty', style: { padding: '16px 8px', textAlign: 'center', color: COLORS.tertiary } }, t('compare.noResults'))

      const cards = h('div', { key: 'cards-grid', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 8 } },
        visibleOptions.map(option => {
          const selected = option.id === selectedId
          const hovered = option.id === hoveredId
          return h('button', {
            key: option.id,
            type: 'button',
            'aria-pressed': selected,
            'aria-label': t('compare.chooseLabel', { name: option.name }),
            onClick: () => selectOption(option.id),
            onMouseEnter: () => setHoveredId(option.id),
            onMouseLeave: () => setHoveredId(null),
            style: {
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
              padding: 10,
              minWidth: 0,
              border: `1px solid ${selected ? COLORS.accent : hovered ? COLORS.borderStrong : COLORS.border}`,
              borderRadius: 10,
              background: selected ? COLORS.accentWash : hovered ? 'var(--dsw-alias-interactive-bg-hover)' : COLORS.layer2,
              color: COLORS.primary,
              font: 'inherit',
              fontSize: 12,
              lineHeight: '18px',
              textAlign: 'left',
              cursor: 'pointer',
            },
          }, [
            h('div', { key: 'top', style: { display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' } }, [
              h('div', { key: 'namewrap', style: { display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 } }, [
                h('span', {
                  key: 'dot',
                  'aria-hidden': true,
                  style: { width: 14, height: 14, borderRadius: '50%', border: `1.5px solid ${selected ? COLORS.accent : COLORS.borderStrong}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: 'none', boxSizing: 'border-box' },
                }, selected ? h('span', { style: { width: 7, height: 7, borderRadius: '50%', background: COLORS.accent } }) : null),
                h('span', { key: 'name', style: { fontWeight: 600, overflowWrap: 'anywhere' } }, option.name),
              ]),
              h('span', { key: 'price', style: { color: COLORS.primary, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', fontWeight: 550 } }, option.price),
            ]),
            option.subtitle ? h('div', { key: 'subtitle', style: { color: COLORS.secondary, overflowWrap: 'anywhere' } }, option.subtitle) : null,
            (option.badge || option.recommended) ? h('div', { key: 'badges', style: { display: 'flex', flexWrap: 'wrap', gap: 5 } }, [
              option.recommended && option.badge.trim().toLocaleLowerCase() !== 'recommended' ? h('span', { key: 'rec', style: { padding: '1px 7px', borderRadius: 999, background: 'color-mix(in srgb, var(--dsw-alias-state-success-primary) 15%, transparent)', color: 'var(--dsw-alias-state-success-primary)', fontSize: 11, whiteSpace: 'nowrap' } }, t('compare.recommended')) : null,
              option.badge ? h('span', { key: 'badge', style: { padding: '1px 7px', borderRadius: 999, background: 'var(--dsw-alias-interactive-bg-hover)', color: COLORS.secondary, fontSize: 11, whiteSpace: 'nowrap' } }, option.badge) : null,
            ]) : null,
            displayedKeys.length > 0 ? h('div', { key: 'attrs', style: { display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', columnGap: 8, rowGap: 1, marginTop: 2 } },
              displayedKeys.flatMap(key => [
                h('span', { key: `k-${key}`, style: { color: COLORS.tertiary } }, key),
                h('span', { key: `v-${key}`, style: { color: COLORS.secondary, overflowWrap: 'anywhere', textAlign: 'right' } }, option.attributes[key] ?? '—'),
              ])) : null,
          ])
        }),
      )

      const table = h('div', { key: 'table-wrap', style: { overflowX: 'auto' } }, h('table', {
        style: { width: '100%', borderCollapse: 'collapse', fontSize: 12, lineHeight: '18px' },
      }, [
        h('thead', { key: 'head' }, h('tr', null, [
          h('th', { key: 'option', scope: 'col', style: { padding: '6px 8px', textAlign: 'left', color: COLORS.tertiary, fontWeight: 500, borderBottom: `1px solid ${COLORS.border}` } }, t('compare.optionColumn')),
          ...displayedKeys.map(key => h('th', { key, scope: 'col', style: { padding: '6px 8px', textAlign: 'left', color: COLORS.tertiary, fontWeight: 500, borderBottom: `1px solid ${COLORS.border}`, whiteSpace: 'nowrap' } }, key)),
        ])),
        h('tbody', { key: 'body' }, visibleOptions.map(option => {
          const selected = option.id === selectedId
          return h('tr', { key: option.id, style: { background: selected ? COLORS.accentWash : undefined } }, [
            h('td', { key: 'option', style: { padding: '6px 8px', borderBottom: `1px solid ${COLORS.border}`, verticalAlign: 'top' } }, [
              h('div', { key: 'name', style: { fontWeight: 600, whiteSpace: 'nowrap' } }, option.name),
              option.subtitle ? h('div', { key: 'sub', style: { color: COLORS.secondary, whiteSpace: 'nowrap' } }, option.subtitle) : null,
              h('div', { key: 'actions', style: { display: 'flex', gap: 6, alignItems: 'center', marginTop: 3 } }, [
                h(ControlButton, { key: 'select', small: true, active: selected, onClick: () => selectOption(option.id), ariaLabel: t('compare.chooseLabel', { name: option.name }) }, selected ? t('compare.selected') : t('compare.select')),
                option.price ? h('span', { key: 'price', style: { color: COLORS.secondary, fontVariantNumeric: 'tabular-nums' } }, option.price) : null,
              ]),
            ]),
            ...displayedKeys.map(key => h('td', { key, style: { padding: '6px 8px', borderBottom: `1px solid ${COLORS.border}`, verticalAlign: 'top', color: COLORS.secondary, whiteSpace: 'nowrap' } }, option.attributes[key] ?? '—')),
          ])
        })),
      ]))

      const selectionBar = selectedOption ? h('div', {
        key: 'selection',
        style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 10, paddingTop: 10, borderTop: `1px solid ${COLORS.border}` },
      }, [
        h('div', { key: 'label', style: { display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 } }, [
          h('span', { key: 'selected', style: { color: COLORS.primary, fontWeight: 550, overflowWrap: 'anywhere' } }, t('compare.selectedOption', { name: selectedOption.name })),
          sentName !== null ? h('span', { key: 'sent', style: { color: COLORS.secondary }, role: 'status', 'aria-live': 'polite' }, t('compare.choiceSent', { name: sentName })) : null,
        ]),
        h(ControlButton, { key: 'send', primary: true, onClick: sendChoice, disabled: !inputActions }, t('compare.sendChoice')),
      ]) : null

      return h(WidgetShell, {
        kind: 'compare',
        title: data.title || t('compare.defaultTitle'),
        description: data.description,
        t,
      }, [
        h('div', { key: 'search', style: { marginBottom: 9 } }, h('input', {
          type: 'search',
          value: query,
          onChange: event => setQuery(event.target.value),
          placeholder: t('compare.searchPlaceholder'),
          'aria-label': t('compare.searchLabel'),
          style: textInputStyle,
        })),
        h('div', { key: 'controls-wrap', style: { marginBottom: 10 } }, controls),
        differencesOnly && displayedKeys.length === 0
          ? h('div', { key: 'all-same', style: { color: COLORS.tertiary, padding: '4px 0 8px' } }, t('compare.noDifferences'))
          : null,
        visibleOptions.length === 0 ? emptyNotice : view === 'cards' ? cards : table,
        selectionBar,
      ])
    }

    function DashboardWidget({ data, t }) {
      const [range, setRange] = React.useState('all')
      const [seriesIndex, setSeriesIndex] = React.useState(0)
      const [view, setView] = React.useState('chart')
      const windowed = dashboardWindow(data, range)
      const safeSeriesIndex = Math.min(seriesIndex, windowed.series.length - 1)
      const selectedSeries = windowed.series[safeSeriesIndex]
      const summary = summarizeNumbers(selectedSeries.values)
      const values = selectedSeries.values
      const minValue = Math.min(0, ...values)
      const maxValue = Math.max(0, ...values)
      const span = maxValue - minValue || 1
      const zeroPercent = ((0 - minValue) / span) * 100
      const stats = [
        [t('dashboard.total'), summary.total],
        [t('dashboard.average'), summary.average],
        [t('dashboard.latest'), summary.latest],
      ]

      const chart = h('div', { key: 'chart', role: 'img', 'aria-label': t('dashboard.chartAria', { name: selectedSeries.name }) }, [
        h('div', { key: 'plot', style: { position: 'relative', height: 160, display: 'flex', gap: 4 } }, [
          h('div', { key: 'zeroline', 'aria-hidden': true, style: { position: 'absolute', left: 0, right: 0, bottom: `${zeroPercent}%`, borderTop: `1px solid ${COLORS.border}`, zIndex: 0 } }),
          ...values.map((value, index) => {
            const height = Math.abs(value) / span * 100
            const bottom = value >= 0 ? zeroPercent : zeroPercent - height
            return h('div', { key: index, style: { position: 'relative', flex: '1 1 0', minWidth: 4, zIndex: 1 } }, h('div', {
              title: t('dashboard.valueTitle', { label: windowed.labels[index], value: formatMetric(value, data.unit) }),
              style: {
                position: 'absolute',
                left: '14%',
                right: '14%',
                bottom: `${bottom}%`,
                height: `${height}%`,
                minHeight: value === 0 ? 0 : 1,
                borderRadius: '3px 3px 0 0',
                background: SERIES_COLORS[safeSeriesIndex % SERIES_COLORS.length],
              },
            }))
          }),
        ]),
        h('div', { key: 'labels', 'aria-hidden': true, style: { display: 'flex', gap: 4, marginTop: 4 } },
          windowed.labels.map((label, index) => {
            const every = Math.max(1, Math.ceil(windowed.labels.length / 8))
            const show = windowed.labels.length <= 8 || index === 0 || index === windowed.labels.length - 1 || index % every === 0
            return h('div', { key: index, style: { flex: '1 1 0', minWidth: 4, textAlign: 'center', color: COLORS.tertiary, fontSize: 10, lineHeight: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, show ? label : '')
          }),
        ),
      ])

      const table = h('div', { key: 'table', style: { overflowX: 'auto' } }, h('table', {
        style: { width: '100%', borderCollapse: 'collapse', fontSize: 12, lineHeight: '18px' },
      }, [
        h('thead', { key: 'head' }, h('tr', null, [
          h('th', { key: 'label', scope: 'col', style: { padding: '5px 7px', textAlign: 'left', color: COLORS.tertiary, fontWeight: 500, borderBottom: `1px solid ${COLORS.border}` } }, ''),
          ...windowed.series.map((series, index) => h('th', { key: series.name + index, scope: 'col', style: { padding: '5px 7px', textAlign: 'right', color: index === safeSeriesIndex ? COLORS.primary : COLORS.tertiary, fontWeight: 500, borderBottom: `1px solid ${COLORS.border}`, whiteSpace: 'nowrap' } }, series.name)),
        ])),
        h('tbody', { key: 'body' }, windowed.labels.map((label, rowIndex) => h('tr', { key: label + rowIndex }, [
          h('td', { key: 'label', style: { padding: '4px 7px', color: COLORS.secondary, borderBottom: `1px solid ${COLORS.border}`, whiteSpace: 'nowrap' } }, label),
          ...windowed.series.map((series, index) => h('td', { key: series.name + index, style: { padding: '4px 7px', textAlign: 'right', color: index === safeSeriesIndex ? COLORS.primary : COLORS.secondary, borderBottom: `1px solid ${COLORS.border}`, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } }, formatMetric(series.values[rowIndex], data.unit))),
        ]))),
      ]))

      return h(WidgetShell, {
        kind: 'dashboard',
        title: data.title || t('dashboard.defaultTitle'),
        description: data.description,
        t,
      }, [
        h('div', { key: 'stats', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 8, marginBottom: 10 } },
          stats.map(([label, value]) => h('div', { key: label, style: { padding: '8px 10px', borderRadius: 10, background: COLORS.layer2, border: `1px solid ${COLORS.border}` } }, [
            h('div', { key: 'label', style: { color: COLORS.tertiary, fontSize: 11 } }, label),
            h('div', { key: 'value', style: { color: COLORS.primary, fontSize: 17, lineHeight: '23px', fontWeight: 600, fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' } }, formatMetric(value, data.unit)),
          ])),
        ),
        h('div', { key: 'controls', style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 10 } }, [
          h('div', { key: 'range', style: { display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }, role: 'group', 'aria-label': t('dashboard.range') }, [
            h(ControlButton, { key: 'all', active: range === 'all', onClick: () => setRange('all'), ariaPressed: range === 'all' }, t('dashboard.allData')),
            h(ControlButton, { key: 'half', active: range === 'half', onClick: () => setRange('half'), ariaPressed: range === 'half' }, t('dashboard.recentHalf')),
          ]),
          h('div', { key: 'view', style: { display: 'flex', gap: 5, alignItems: 'center' }, role: 'group', 'aria-label': t('dashboard.view') }, [
            h(ControlButton, { key: 'chart', active: view === 'chart', onClick: () => setView('chart'), ariaPressed: view === 'chart' }, t('common.chart')),
            h(ControlButton, { key: 'table', active: view === 'table', onClick: () => setView('table'), ariaPressed: view === 'table' }, t('common.table')),
          ]),
        ]),
        windowed.series.length > 1 ? h('div', { key: 'series', style: { display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center', marginBottom: 10 }, role: 'group', 'aria-label': t('dashboard.series') },
          windowed.series.map((series, index) => h('span', { key: series.name + index, style: { display: 'inline-flex', alignItems: 'center', gap: 5 } }, [
            h(ControlButton, { key: 'btn', active: index === safeSeriesIndex, onClick: () => setSeriesIndex(index), ariaPressed: index === safeSeriesIndex }, [
              h('span', { key: 'swatch', 'aria-hidden': true, style: { width: 8, height: 8, borderRadius: 2, background: SERIES_COLORS[index % SERIES_COLORS.length], display: 'inline-block' } }),
              series.name,
            ]),
          ]))) : null,
        view === 'chart' ? chart : table,
      ])
    }

    function MapItineraryWidget({ data, t }) {
      const [itinerary, setItinerary] = React.useState(() => data.itinerary.slice())
      const placeById = new Map(data.places.map(place => [place.id, place]))
      const ordered = itinerary.map(id => placeById.get(id)).filter(Boolean)
      const otherPlaces = data.places.filter(place => !itinerary.includes(place.id))
      const projection = mapProjection(data.places)
      const pointById = new Map(projection.points.map(point => [point.id, point]))
      const itineraryPoints = ordered.map(place => pointById.get(place.id)).filter(Boolean)

      const addPlace = id => setItinerary(current => current.includes(id) ? current : [...current, id])
      const removePlace = id => setItinerary(current => current.filter(item => item !== id))
      const movePlace = (index, delta) => setItinerary(current => moveItem(current, index, delta))

      const gridLines = []
      for (const fraction of [0.2, 0.4, 0.6, 0.8]) {
        gridLines.push(h('line', { key: `v-${fraction}`, x1: projection.width * fraction, y1: 0, x2: projection.width * fraction, y2: projection.height, stroke: COLORS.border, strokeWidth: 1, opacity: 0.55 }))
        gridLines.push(h('line', { key: `h-${fraction}`, x1: 0, y1: projection.height * fraction, x2: projection.width, y2: projection.height * fraction, stroke: COLORS.border, strokeWidth: 1, opacity: 0.55 }))
      }

      const mapSvg = h('svg', {
        viewBox: `0 0 ${projection.width} ${projection.height}`,
        role: 'img',
        'aria-label': data.title || t('map.defaultTitle'),
        style: { display: 'block', width: '100%', height: 'auto', borderRadius: 10, background: COLORS.layer2, border: `1px solid ${COLORS.border}` },
      }, [
        h('rect', { key: 'bg', x: 0, y: 0, width: projection.width, height: projection.height, fill: COLORS.layer2 }),
        h('g', { key: 'grid' }, gridLines),
        ...data.places.filter(place => !itinerary.includes(place.id)).map(place => {
          const point = pointById.get(place.id)
          if (!point) return null
          return h('g', { key: `other-${place.id}` }, [
            h('circle', { cx: point.x, cy: point.y, r: 4.5, fill: COLORS.tertiary, opacity: 0.55 }, h('title', null, place.name)),
            h('circle', { cx: point.x, cy: point.y, r: 9, fill: 'transparent', style: { cursor: 'pointer' }, onClick: () => addPlace(place.id) }, h('title', null, t('map.addAria', { name: place.name }))),
          ])
        }),
        itineraryPoints.length > 1 ? h('polyline', {
          key: 'route',
          points: itineraryPoints.map(point => `${point.x},${point.y}`).join(' '),
          fill: 'none',
          stroke: 'var(--dsw-alias-state-business-primary, #5B8DEF)',
          strokeWidth: 2.2,
          strokeDasharray: '7 6',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          opacity: 0.9,
        }) : null,
        ...ordered.map((place, index) => {
          const point = pointById.get(place.id)
          if (!point) return null
          return h('g', { key: `stop-${place.id}` }, [
            h('circle', { cx: point.x, cy: point.y, r: 12, fill: 'var(--dsw-alias-state-business-primary, #5B8DEF)', stroke: COLORS.layer2, strokeWidth: 2 }),
            h('text', { x: point.x, y: point.y + 4, textAnchor: 'middle', fontSize: 11, fontWeight: 650, fill: '#FFFFFF', style: { pointerEvents: 'none' } }, String(index + 1)),
            h('text', {
              x: point.x,
              y: point.y - 18,
              textAnchor: 'middle',
              fontSize: 10,
              fill: COLORS.secondary,
              stroke: COLORS.layer2,
              strokeWidth: 3,
              style: { paintOrder: 'stroke', pointerEvents: 'none' },
            }, place.name.length > 22 ? `${place.name.slice(0, 21)}…` : place.name),
            h('title', null, place.name),
          ])
        }),
      ])

      const itineraryRows = ordered.map((place, index) => h('div', {
        key: place.id,
        style: { display: 'flex', alignItems: 'center', gap: 6, padding: '5px 6px', border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.layer2 },
      }, [
        h('span', { key: 'num', 'aria-hidden': true, style: { width: 20, height: 20, flex: 'none', borderRadius: '50%', background: 'var(--dsw-alias-state-business-primary, #5B8DEF)', color: '#fff', fontSize: 11, fontWeight: 650, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } }, String(index + 1)),
        h('div', { key: 'text', style: { flex: '1 1 auto', minWidth: 0 } }, [
          h('div', { key: 'name', style: { display: 'flex', alignItems: 'center', gap: 5, minWidth: 0 } }, [
            h('span', { key: 'label', style: { color: COLORS.primary, fontWeight: 550, overflowWrap: 'anywhere' } }, place.name),
            h('a', {
              key: 'osm',
              href: `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=14/${place.lat}/${place.lon}`,
              target: '_blank',
              rel: 'noreferrer noopener',
              title: t('map.openOsmAria', { name: place.name }),
              'aria-label': t('map.openOsmAria', { name: place.name }),
              style: { color: COLORS.tertiary, textDecoration: 'none', fontSize: 12, flex: 'none' },
            }, '↗'),
          ]),
          place.note ? h('div', { key: 'note', style: { color: COLORS.tertiary, fontSize: 11, lineHeight: '16px', overflowWrap: 'anywhere' } }, place.note) : null,
        ]),
        h(ControlButton, { key: 'up', small: true, disabled: index === 0, onClick: () => movePlace(index, -1), ariaLabel: t('map.moveUpAria', { name: place.name }), title: t('map.moveUpAria', { name: place.name }) }, '↑'),
        h(ControlButton, { key: 'down', small: true, disabled: index === ordered.length - 1, onClick: () => movePlace(index, 1), ariaLabel: t('map.moveDownAria', { name: place.name }), title: t('map.moveDownAria', { name: place.name }) }, '↓'),
        h(ControlButton, { key: 'remove', small: true, onClick: () => removePlace(place.id), ariaLabel: t('map.removeAria', { name: place.name }), title: t('map.removeAria', { name: place.name }) }, '×'),
      ]))

      const otherRows = otherPlaces.map(place => h('div', {
        key: place.id,
        style: { display: 'flex', alignItems: 'center', gap: 6, padding: '4px 6px', border: `1px solid ${COLORS.border}`, borderRadius: 8 },
      }, [
        h('div', { key: 'text', style: { flex: '1 1 auto', minWidth: 0 } }, [
          h('div', { key: 'name', style: { color: COLORS.secondary, overflowWrap: 'anywhere' } }, place.name),
          place.note ? h('div', { key: 'note', style: { color: COLORS.tertiary, fontSize: 11, lineHeight: '16px', overflowWrap: 'anywhere' } }, place.note) : null,
        ]),
        h(ControlButton, { key: 'add', small: true, onClick: () => addPlace(place.id), ariaLabel: t('map.addAria', { name: place.name }), title: t('map.addAria', { name: place.name }) }, '+'),
      ]))

      return h(WidgetShell, {
        kind: 'map',
        title: data.title || t('map.defaultTitle'),
        description: data.description,
        t,
      }, h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-start' } }, [
        h('div', { key: 'map', style: { flex: '1 1 300px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 } }, [
          mapSvg,
          h('p', { key: 'disclaimer', style: { margin: 0, color: COLORS.tertiary, fontSize: 11, lineHeight: '16px' } }, t('map.disclaimer')),
        ]),
        h('div', { key: 'side', style: { flex: '1 1 200px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 } }, [
          h('div', { key: 'itinerary' }, [
            h('h4', { key: 'h', style: { margin: '0 0 5px', fontSize: 12, lineHeight: '18px', fontWeight: 600, color: COLORS.secondary } }, t('map.itinerary')),
            ordered.length === 0
              ? h('p', { key: 'empty', style: { margin: '4px 0 8px', color: COLORS.tertiary, fontSize: 12 } }, t('map.emptyItinerary'))
              : h('div', { key: 'rows', style: { display: 'flex', flexDirection: 'column', gap: 5 } }, itineraryRows),
          ]),
          h('div', { key: 'other' }, [
            h('h4', { key: 'h', style: { margin: '2px 0 5px', fontSize: 12, lineHeight: '18px', fontWeight: 600, color: COLORS.secondary } }, t('map.otherPlaces')),
            otherPlaces.length === 0
              ? h('p', { key: 'all', style: { margin: '4px 0 0', color: COLORS.tertiary, fontSize: 12 } }, t('map.allIncluded'))
              : h('div', { key: 'rows', style: { display: 'flex', flexDirection: 'column', gap: 5 } }, otherRows),
          ]),
        ]),
      ]))
    }

    function FlowDiagramWidget({ data, t }) {
      const layout = flowLayout(data)
      const titleById = new Map(data.nodes.map(node => [node.id, node.title]))
      const describedNodes = data.nodes.map(node => node.detail ? `${node.title} (${node.detail})` : node.title)
      const describedEdges = layout.edges.map(edge => {
        const fromTitle = titleById.get(edge.from) || edge.from
        const toTitle = titleById.get(edge.to) || edge.to
        return edge.label ? `${fromTitle} to ${toTitle}, ${edge.label}` : `${fromTitle} to ${toTitle}`
      })
      const ariaLabel = [
        data.title || t('flow.defaultTitle'),
        data.description,
        `Nodes: ${describedNodes.join('; ')}.`,
        describedEdges.length > 0 ? `Connections: ${describedEdges.join('; ')}.` : '',
        data.caption,
      ].filter(Boolean).join(' ')
      const svg = h('svg', {
        viewBox: `0 0 ${layout.width} ${layout.height}`,
        role: 'img',
        'aria-label': ariaLabel,
        style: { display: 'block', width: '100%', height: 'auto', maxWidth: '100%' },
      }, [
        ...layout.edges.map((edge, index) => {
          const tone = TONE_STYLES[edge.tone] || TONE_STYLES.neutral
          return h('g', { key: `edge-${index}` }, [
            h('path', {
              key: 'path',
              d: edge.path,
              fill: 'none',
              stroke: tone.edge,
              strokeWidth: 1.7,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }),
            h('polygon', { key: 'arrow', points: edge.arrow, fill: tone.edge }),
          ])
        }),
        ...layout.nodes.map(({ node, x, y, w, h: boxHeight }) => {
          const tone = TONE_STYLES[node.tone] || TONE_STYLES.neutral
          return h('g', { key: node.id }, [
            h('rect', {
              key: 'box',
              x,
              y,
              width: w,
              height: boxHeight,
              rx: 12,
              style: { fill: tone.nodeFill, stroke: tone.nodeStroke, strokeWidth: 1.3 },
            }),
            h('foreignObject', {
              key: 'text',
              x,
              y,
              width: w,
              height: boxHeight,
              style: { pointerEvents: 'none' },
            }, h('div', {
              xmlns: 'http://www.w3.org/1999/xhtml',
              title: node.detail ? `${node.title} — ${node.detail}` : node.title,
              style: {
                boxSizing: 'border-box',
                width: '100%',
                height: '100%',
                padding: '9px 8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                textAlign: 'center',
                fontFamily: 'inherit',
                color: COLORS.primary,
              },
            }, [
              h('div', {
                key: 'title',
                style: {
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: 2,
                  overflow: 'hidden',
                  fontSize: 12.5,
                  lineHeight: '16px',
                  fontWeight: 650,
                  color: COLORS.primary,
                  overflowWrap: 'anywhere',
                },
              }, node.title),
              node.detail ? h('div', {
                key: 'detail',
                style: {
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: 2,
                  overflow: 'hidden',
                  fontSize: 10.5,
                  lineHeight: '14px',
                  color: COLORS.secondary,
                  overflowWrap: 'anywhere',
                },
              }, node.detail) : null,
            ])),
          ])
        }),
        ...layout.edges.map((edge, index) => edge.label ? h('text', {
          key: `label-${index}`,
          x: edge.labelX,
          y: edge.labelY,
          textAnchor: 'middle',
          fontSize: 10.5,
          fontWeight: 500,
          fill: COLORS.secondary,
          stroke: COLORS.layer1,
          strokeWidth: 4,
          style: { paintOrder: 'stroke', pointerEvents: 'none' },
        }, edge.label) : null),
      ])
      return h(WidgetShell, {
        kind: 'flow',
        title: data.title || t('flow.defaultTitle'),
        description: data.description,
        t,
      }, [
        svg,
        data.caption ? h('p', { key: 'caption', style: { margin: '8px 0 0', color: COLORS.tertiary, fontSize: 11, lineHeight: '16px' } }, data.caption) : null,
      ])
    }

    function CalloutWidget({ data, t }) {
      const tone = TONE_STYLES[data.tone] || TONE_STYLES.brand
      const title = data.title || t('callout.defaultTitle')
      const hasBody = Boolean(data.body || data.points.length || data.footer)
      return h('div', {
        role: 'note',
        style: {
          margin: '8px 0',
          padding: '12px 14px 13px',
          border: `1px solid ${tone.border}`,
          borderRadius: 12,
          background: tone.wash,
          color: COLORS.primary,
          boxSizing: 'border-box',
          minWidth: 0,
          maxWidth: '100%',
          fontFamily: 'inherit',
          fontSize: 12.5,
          lineHeight: '19px',
        },
      }, [
        h('div', { key: 'head', style: { display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: hasBody ? 7 : 0 } }, [
          h('span', { key: 'mark', style: { display: 'inline-flex', color: tone.accent, paddingTop: 2, flex: 'none' } }, h(WidgetMark, { kind: 'callout' })),
          h('span', {
            key: 'title',
            style: {
              display: 'inline',
              padding: '2px 8px 3px',
              borderRadius: 6,
              background: tone.highlight,
              color: tone.accent,
              fontSize: 14,
              lineHeight: '21px',
              fontWeight: 650,
              overflowWrap: 'anywhere',
              boxDecorationBreak: 'clone',
              WebkitBoxDecorationBreak: 'clone',
            },
          }, title),
        ]),
        data.body ? h('p', {
          key: 'body',
          style: {
            margin: 0,
            color: COLORS.primary,
            fontSize: 12.5,
            lineHeight: '19px',
            overflowWrap: 'anywhere',
            whiteSpace: 'pre-wrap',
          },
        }, data.body) : null,
        data.points.length > 0 ? h('ul', {
          key: 'points',
          style: {
            margin: '6px 0 0',
            padding: 0,
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          },
        }, data.points.map((point, index) => h('li', {
          key: index,
          style: { display: 'flex', alignItems: 'flex-start', gap: 8 },
        }, [
          h('span', {
            key: 'dot',
            'aria-hidden': true,
            style: { flex: 'none', width: 6, height: 6, marginTop: 7, borderRadius: '50%', background: tone.accent },
          }),
          h('span', { key: 'text', style: { overflowWrap: 'anywhere' } }, point),
        ]))) : null,
        data.footer ? h('p', {
          key: 'footer',
          style: {
            margin: '7px 0 0',
            color: COLORS.tertiary,
            fontSize: 11,
            lineHeight: '16px',
            overflowWrap: 'anywhere',
          },
        }, data.footer) : null,
      ])
    }

    function PlotWidget({ data, t }) {
      const [sliderValue, setSliderValue] = React.useState(data.slider.value)
      const [hiddenSeries, setHiddenSeries] = React.useState({})
      const sampled = plotSample(data, sliderValue)
      const bounds = plotBounds(data)
      const width = 700
      const height = 260
      const padLeft = data.yLabel ? 54 : 40
      const padRight = 22
      const padTop = 16
      const padBottom = 40
      const plotWidth = width - padLeft - padRight
      const plotHeight = height - padTop - padBottom
      const xScale = x => padLeft + (x - bounds.minX) / (bounds.maxX - bounds.minX) * plotWidth
      const yScale = y => padTop + (1 - (y - bounds.minY) / (bounds.maxY - bounds.minY)) * plotHeight
      const xTicks = plotTicks(bounds.minX, bounds.maxX, 4)
      const yTicks = plotTicks(bounds.minY, bounds.maxY, 4)
      const sliderLabel = data.slider.label || t('plot.defaultSlider')
      const sliderText = formatPlotValue(sliderValue, data.slider.unit, data.slider.decimals)
      const metricText = data.metrics.map((metric, index) => `${metric.label}: ${formatPlotValue(sampled.metrics[index], metric.unit, metric.decimals)}`).join('; ')
      const visibleSeriesNames = data.series.filter((series, index) => !hiddenSeries[index]).map(series => series.name)
      const ariaLabel = [
        data.title || t('plot.defaultTitle'),
        data.description,
        `${sliderLabel}: ${sliderText}`,
        `Series: ${visibleSeriesNames.join(', ') || 'none'}`,
        metricText ? `Metrics: ${metricText}` : '',
      ].filter(Boolean).join('. ')

      const grid = []
      for (const tick of xTicks) {
        const x = xScale(tick)
        grid.push(h('line', {
          key: `v-${tick}`,
          x1: x,
          y1: padTop,
          x2: x,
          y2: padTop + plotHeight,
          stroke: COLORS.border,
          strokeWidth: 1,
          opacity: 0.55,
        }))
      }
      for (const tick of yTicks) {
        const y = yScale(tick)
        grid.push(h('line', {
          key: `h-${tick}`,
          x1: padLeft,
          y1: y,
          x2: padLeft + plotWidth,
          y2: y,
          stroke: COLORS.border,
          strokeWidth: 1,
          opacity: 0.55,
        }))
      }

      const seriesElements = data.series.map((series, index) => {
        if (hiddenSeries[index]) return null
        const points = sampled.series[index].map(point => [xScale(point[0]), yScale(point[1])])
        const tone = TONE_STYLES[series.tone] || TONE_STYLES.neutral
        const path = data.smooth
          ? smoothPath(points)
          : points.length === 0
            ? ''
            : `M ${points[0][0]} ${points[0][1]} ${points.slice(1).map(point => `L ${point[0]} ${point[1]}`).join(' ')}`
        const dash = series.line === 'dashed' ? '7 5' : series.line === 'dotted' ? '2 4' : undefined
        return h('g', { key: `series-${index}` }, [
          path ? h('path', {
            key: 'line',
            d: path,
            fill: 'none',
            stroke: tone.edge,
            strokeWidth: 2.2,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            strokeDasharray: dash,
            opacity: 0.95,
          }) : null,
          ...(series.markers ? points.map((point, pointIndex) => h('circle', {
            key: `dot-${pointIndex}`,
            cx: point[0],
            cy: point[1],
            r: 4,
            fill: tone.edge,
            stroke: COLORS.layer1,
            strokeWidth: 1.5,
            style: { pointerEvents: 'none' },
          })) : []),
        ])
      })

      const axes = h('g', { key: 'axes' }, [
        h('line', { key: 'x', x1: padLeft, y1: padTop + plotHeight, x2: padLeft + plotWidth, y2: padTop + plotHeight, stroke: COLORS.borderStrong, strokeWidth: 1.1 }),
        h('line', { key: 'y', x1: padLeft, y1: padTop, x2: padLeft, y2: padTop + plotHeight, stroke: COLORS.borderStrong, strokeWidth: 1.1 }),
      ])

      const chart = h('svg', {
        viewBox: `0 0 ${width} ${height}`,
        role: 'img',
        'aria-label': ariaLabel,
        style: { display: 'block', width: '100%', height: 'auto' },
      }, [
        h('g', { key: 'grid' }, grid),
        axes,
        ...seriesElements,
        ...xTicks.map(tick => h('text', {
          key: `x-tick-${tick}`,
          x: xScale(tick),
          y: padTop + plotHeight + 14,
          textAnchor: 'middle',
          fontSize: 9.5,
          fill: COLORS.tertiary,
          style: { fontVariantNumeric: 'tabular-nums' },
        }, formatNumber(tick))),
        ...yTicks.map(tick => h('text', {
          key: `y-tick-${tick}`,
          x: padLeft - 6,
          y: yScale(tick) + 3,
          textAnchor: 'end',
          fontSize: 9.5,
          fill: COLORS.tertiary,
          style: { fontVariantNumeric: 'tabular-nums' },
        }, formatNumber(tick))),
        data.xLabel ? h('text', {
          key: 'x-label',
          x: padLeft + plotWidth / 2,
          y: height - 8,
          textAnchor: 'middle',
          fontSize: 11,
          fill: COLORS.secondary,
        }, data.xLabel) : null,
        data.yLabel ? h('text', {
          key: 'y-label',
          x: 12,
          y: padTop + plotHeight / 2,
          textAnchor: 'middle',
          fontSize: 11,
          fill: COLORS.secondary,
          transform: `rotate(-90 12 ${padTop + plotHeight / 2})`,
        }, data.yLabel) : null,
      ])

      const legend = data.series.length > 1 ? h('div', {
        key: 'legend',
        style: { marginTop: 6 },
      }, [
        h('div', {
          key: 'items',
          style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
        }, data.series.map((series, index) => {
          const tone = TONE_STYLES[series.tone] || TONE_STYLES.neutral
          const dash = series.line === 'dashed' ? '6 4' : series.line === 'dotted' ? '2 4' : undefined
          const hidden = Boolean(hiddenSeries[index])
          return h('button', {
            key: index,
            type: 'button',
            onClick: () => setHiddenSeries(current => ({ ...current, [index]: !current[index] })),
            'aria-pressed': !hidden,
            'aria-label': t('plot.toggleSeries', { name: series.name }),
            title: t('plot.toggleSeries', { name: series.name }),
            style: {
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '2px 7px',
              border: `1px solid ${hidden ? COLORS.border : COLORS.borderStrong}`,
              borderRadius: 999,
              background: hidden ? 'transparent' : COLORS.layer2,
              color: hidden ? COLORS.tertiary : COLORS.secondary,
              font: 'inherit',
              fontSize: 11.5,
              lineHeight: '16px',
              cursor: 'pointer',
              opacity: hidden ? 0.6 : 1,
              textDecoration: hidden ? 'line-through' : 'none',
            },
          }, [
            h('svg', {
              key: 'sample',
              width: 24,
              height: 12,
              viewBox: '0 0 24 12',
              'aria-hidden': true,
              style: { flex: 'none' },
            }, [
              h('line', { key: 'line', x1: 2, y1: 6, x2: 22, y2: 6, stroke: tone.edge, strokeWidth: 2.2, strokeLinecap: 'round', strokeDasharray: dash }),
              series.markers ? h('circle', { key: 'dot', cx: 12, cy: 6, r: 3.2, fill: tone.edge }) : null,
            ]),
            series.name,
          ])
        })),
        h('div', {
          key: 'hint',
          style: { marginTop: 3, color: COLORS.tertiary, fontSize: 10.5, lineHeight: '15px' },
        }, t('plot.toggleHint')),
      ]) : null

      const caption = data.caption ? h('p', {
        key: 'caption',
        style: { margin: '6px 0 0', color: COLORS.tertiary, fontSize: 11, lineHeight: '16px' },
      }, data.caption) : null

      const slider = h('div', { key: 'slider', style: { marginTop: 12 } }, [
        h('div', {
          key: 'labels',
          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 },
        }, [
          h('span', { key: 'label', style: { fontSize: 13, lineHeight: '19px', fontWeight: 550, color: COLORS.primary } }, sliderLabel),
          h('span', {
            key: 'value',
            style: { fontSize: 14, lineHeight: '20px', fontWeight: 650, color: COLORS.primary, fontVariantNumeric: 'tabular-nums' },
          }, sliderText),
        ]),
        h('input', {
          key: 'input',
          type: 'range',
          min: data.slider.min,
          max: data.slider.max,
          step: data.slider.step,
          value: sliderValue,
          onChange: event => setSliderValue(Number(event.target.value)),
          'aria-label': sliderLabel,
          style: { width: '100%', margin: '6px 0 0', accentColor: COLORS.accent, cursor: 'pointer' },
        }),
      ])

      const metrics = data.metrics.length > 0 ? h('div', {
        key: 'metrics',
        style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10, marginTop: 12 },
      }, data.metrics.map((metric, index) => h('div', { key: index }, [
        h('div', { key: 'label', style: { color: COLORS.secondary, fontSize: 12, lineHeight: '17px' } }, metric.label),
        h('div', {
          key: 'value',
          style: { color: COLORS.primary, fontSize: 21, lineHeight: '27px', fontWeight: 650, fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' },
        }, formatPlotValue(sampled.metrics[index], metric.unit, metric.decimals)),
        metric.hint ? h('div', { key: 'hint', style: { color: COLORS.tertiary, fontSize: 11, lineHeight: '15px' } }, metric.hint) : null,
      ]))) : null

      const omittedNote = data.omittedFrames > 0 ? h('p', {
        key: 'omitted',
        style: { margin: '10px 0 0', color: COLORS.tertiary, fontSize: 11, lineHeight: '16px' },
      }, t('plot.omittedFrames', { count: data.omittedFrames })) : null

      return h(WidgetShell, {
        kind: 'plot',
        title: data.title || t('plot.defaultTitle'),
        description: data.description,
        t,
      }, [
        chart,
        legend,
        caption,
        slider,
        metrics,
        omittedNote,
      ])
    }

    function TimelineWidget({ data, t }) {
      const layout = timelineLayout(data)
      const rows = layout.rows.map((row, rowIndex) => {
        const barWidth = `${Math.max(2, row.widthPercent)}%`
        return h('div', {
          key: rowIndex,
          'aria-hidden': true,
          style: { display: 'flex', flexDirection: 'column', gap: 5 },
        }, [
          h('div', { key: 'head', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 6 } }, [
            h('span', { key: 'label', style: { color: COLORS.primary, fontSize: 12.5, lineHeight: '18px', fontWeight: 600 } }, row.label),
            row.note ? h('span', { key: 'note', style: { color: COLORS.secondary, fontSize: 11.5, lineHeight: '17px', overflowWrap: 'anywhere' } }, row.note) : null,
          ]),
          h('div', { key: 'track', style: { width: '100%' } }, [
            h('div', {
              key: 'bar',
              style: { display: 'flex', gap: 4, width: barWidth },
            }, row.segments.map((segment, segmentIndex) => {
              const tone = TIMELINE_TONE_STYLES[segment.tone] || TIMELINE_TONE_STYLES.neutral
              return h('div', {
                key: segmentIndex,
                title: segment.label ? `${segment.label}: ${formatNumber(segment.duration)}` : formatNumber(segment.duration),
                style: {
                  flexGrow: segment.duration,
                  flexBasis: 0,
                  minWidth: 0,
                  height: 34,
                  padding: '0 8px',
                  borderRadius: 6,
                  background: tone.background,
                  color: tone.text,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  fontSize: 12,
                  lineHeight: '16px',
                  fontWeight: 600,
                },
              }, segment.label)
            })),
            h('div', {
              key: 'durations',
              style: { display: 'flex', gap: 4, width: barWidth, marginTop: 2 },
            }, row.segments.map((segment, segmentIndex) => h('div', {
              key: segmentIndex,
              style: {
                flexGrow: segment.duration,
                flexBasis: 0,
                minWidth: 0,
                color: COLORS.tertiary,
                fontSize: 10.5,
                lineHeight: '14px',
                textAlign: 'center',
                fontVariantNumeric: 'tabular-nums',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              },
            }, formatNumber(segment.duration)))),
          ]),
        ])
      })

      const metrics = data.metrics.length > 0 ? h('div', {
        key: 'metrics',
        style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10, marginTop: 14 },
      }, data.metrics.map((metric, index) => h('div', { key: index }, [
        h('div', { key: 'label', style: { color: COLORS.secondary, fontSize: 12, lineHeight: '17px' } }, metric.label),
        h('div', {
          key: 'value',
          style: { color: COLORS.primary, fontSize: 21, lineHeight: '27px', fontWeight: 650, fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' },
        }, metric.value),
        metric.hint ? h('div', { key: 'hint', style: { color: COLORS.tertiary, fontSize: 11, lineHeight: '15px' } }, metric.hint) : null,
      ]))) : null

      const accessibleTable = h('table', { key: 'accessible-table', style: visuallyHiddenStyle }, [
        h('caption', { key: 'caption' }, data.title || t('timeline.defaultTitle')),
        h('thead', { key: 'head' }, h('tr', null, [
          h('th', { key: 'row', scope: 'col' }, t('timeline.rowColumn')),
          h('th', { key: 'phase', scope: 'col' }, t('timeline.phaseColumn')),
          h('th', { key: 'duration', scope: 'col' }, t('timeline.durationColumn')),
        ])),
        h('tbody', { key: 'body' }, layout.rows.flatMap((row, rowIndex) => [
          ...row.segments.map((segment, segmentIndex) => h('tr', { key: `${rowIndex}-${segmentIndex}` }, [
            h('th', { key: 'row', scope: 'row' }, row.label),
            h('td', { key: 'phase' }, segment.label),
            h('td', { key: 'duration' }, formatNumber(segment.duration)),
          ])),
          h('tr', { key: `${rowIndex}-total` }, [
            h('th', { key: 'row', scope: 'row' }, row.label),
            h('td', { key: 'phase' }, t('timeline.total')),
            h('td', { key: 'duration' }, formatNumber(row.total)),
          ]),
        ])),
      ])

      return h(WidgetShell, {
        kind: 'timeline',
        title: data.title || t('timeline.defaultTitle'),
        description: data.description,
        t,
      }, [
        h('div', { key: 'rows', style: { display: 'flex', flexDirection: 'column', gap: 14 } }, rows),
        accessibleTable,
        metrics,
        data.caption ? h('p', { key: 'caption', style: { margin: '10px 0 0', color: COLORS.tertiary, fontSize: 11, lineHeight: '16px' } }, data.caption) : null,
      ])
    }

    class WidgetErrorBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { failed: false }
      }
      static getDerivedStateFromError() {
        return { failed: true }
      }
      componentDidCatch(error) {
        try {
          console.warn('dsh-widgets: widget render failed', error)
        } catch {
          // Diagnostics must not break the fallback.
        }
      }
      render() {
        return this.state.failed ? this.props.fallback : this.props.children
      }
    }

    function makeWidgetLayer(parse, Widget, kind) {
      return function WidgetFenceLayer(props) {
        const t = typeof props.t === 'function' ? props.t : fallbackTranslate
        if (props.streaming) return props.children
        let data = null
        try {
          data = parse(props.code)
        } catch {
          data = null
        }
        if (data === null) {
          return h(React.Fragment, null, props.children, h('div', { key: 'parse-error', style: { margin: '4px 0 8px', color: COLORS.tertiary, fontSize: 11, lineHeight: '16px' } }, t('widget.parseError')))
        }
        const fallback = h(React.Fragment, null, props.children, h('div', { key: 'render-error', style: { margin: '4px 0 8px', color: COLORS.tertiary, fontSize: 11, lineHeight: '16px' } }, t('widget.renderError')))
        const componentProps = { data, t, inputActions: props.inputActions }
        return h(WidgetErrorBoundary, { fallback }, h(Widget, componentProps))
      }
    }

    const CompareLayer = makeWidgetLayer(parseCompare, CompareWidget, 'compare')
    const DashboardLayer = makeWidgetLayer(parseDashboard, DashboardWidget, 'dashboard')
    const MapLayer = makeWidgetLayer(parseMap, MapItineraryWidget, 'map')
    const FlowLayer = makeWidgetLayer(parseFlow, FlowDiagramWidget, 'flow')
    const CalloutLayer = makeWidgetLayer(parseCallout, CalloutWidget, 'callout')
    const PlotLayer = makeWidgetLayer(parsePlot, PlotWidget, 'plot')
    const TimelineLayer = makeWidgetLayer(parseTimeline, TimelineWidget, 'timeline')

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, ru }), 'widgets: dictionaries')
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'dsh-compare',
          id: '@local/dsh-widgets/fence/compare',
          order: 100,
          locale: NS,
        }, CompareLayer))
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'dsh-dashboard',
          id: '@local/dsh-widgets/fence/dashboard',
          order: 100,
          locale: NS,
        }, DashboardLayer))
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'dsh-map',
          id: '@local/dsh-widgets/fence/map',
          order: 100,
          locale: NS,
        }, MapLayer))
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'dsh-flow',
          id: '@local/dsh-widgets/fence/flow',
          order: 100,
          locale: NS,
        }, FlowLayer))
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'dsh-callout',
          id: '@local/dsh-widgets/fence/callout',
          order: 100,
          locale: NS,
        }, CalloutLayer))
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'dsh-plot',
          id: '@local/dsh-widgets/fence/plot',
          order: 100,
          locale: NS,
        }, PlotLayer))
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'dsh-timeline',
          id: '@local/dsh-widgets/fence/timeline',
          order: 100,
          locale: NS,
        }, TimelineLayer))
      },
      __test: {
        normalizeCompare,
        normalizeDashboard,
        normalizeMap,
        normalizeFlow,
        normalizeCallout,
        normalizePlot,
        normalizeTimeline,
        parseCompare,
        parseDashboard,
        parseMap,
        parseFlow,
        parseCallout,
        parsePlot,
        parseTimeline,
        compareAttributeKeys,
        differingAttributeKeys,
        compareVisibleOptions,
        dashboardWindow,
        summarizeNumbers,
        formatMetric,
        moveItem,
        mapProjection,
        flowLayout,
        plotSample,
        plotBounds,
        plotTicks,
        timelineLayout,
      },
    }
  },
})
