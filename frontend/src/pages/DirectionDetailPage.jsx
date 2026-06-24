import {
  Alert,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Stack,
  Tab,
  Tabs,
  Typography,
} from '@mui/material'
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined'
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined'
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import AnimatedPage from '../components/common/AnimatedPage'
import ActivitesPieChart from '../components/direction/ActivitesPieChart'
import DirectionHero from '../components/direction/DirectionHero'
import DocumentsTypeChart from '../components/direction/DocumentsTypeChart'
import DocumentDetailDialog from '../components/documents/DocumentDetailDialog'
import HistoriqueTable from '../components/historique/HistoriqueTable'
import EntityDataTable, {
  PrioriteChip,
  StatusChip,
  TruncatedText,
} from '../components/direction/EntityDataTable'
import KpiMiniCard from '../components/direction/KpiMiniCard'
import StatistiquesChartsPanel from '../components/statistiques/StatistiquesChartsPanel'
import WorkflowDonutChart from '../components/direction/WorkflowDonutChart'
import { useAuth } from '../hooks/useAuth'
import { useDirectionHistorique } from '../hooks/useHistorique'
import { useDirectionOverview } from '../hooks/useDirectionOverview'
import ActiviteDetailDialog from '../components/activites/ActiviteDetailDialog'
import CompteRenduDetailDialog from '../components/comptes-rendus/CompteRenduDetailDialog'
import RapportDetailDialog from '../components/rapports/RapportDetailDialog'
import StatistiqueDetailDialog from '../components/statistiques/StatistiqueDetailDialog'
import { WORKFLOW_COLORS } from '../utils/directionLabels'
import { getMediaUrl } from '../utils/mediaUrl'
import { ogefremColors } from '../theme/palette'

const TAB_PANELS = [
  { id: 'vue', label: 'Vue d\'ensemble' },
  { id: 'rapports', label: 'Rapports' },
  { id: 'statistiques', label: 'Statistiques' },
  { id: 'comptes-rendus', label: 'Comptes-rendus' },
  { id: 'documents', label: 'Documents' },
  { id: 'activites', label: 'Activités' },
  { id: 'historique', label: 'Journal' },
]

function ChartCard({ children }) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 3, height: '100%' }}>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

function DirectionDetailPage() {
  const { code } = useParams()
  const { user } = useAuth()
  const isDgView = ['DG', 'DGA'].includes(user?.role)
  const { data, isLoading, isError, error } = useDirectionOverview(code)
  const { data: historique, isLoading: historiqueLoading } = useDirectionHistorique(code, { limit: 100 })
  const [tab, setTab] = useState(0)
  const [detailRapport, setDetailRapport] = useState(null)
  const [detailStat, setDetailStat] = useState(null)
  const [detailCr, setDetailCr] = useState(null)
  const [detailDocument, setDetailDocument] = useState(null)
  const [detailActivite, setDetailActivite] = useState(null)

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress sx={{ color: ogefremColors.blue }} />
      </Box>
    )
  }

  if (isError) {
    return (
      <Alert severity="error" variant="outlined">
        Impossible de charger la direction : {error.message}
      </Alert>
    )
  }

  const { direction, compteurs, graphiques, rapports, statistiques, comptes_rendus, documents, activites } =
    data

  const kpis = [
    { label: 'Rapports', value: compteurs.rapports.total, icon: AssessmentOutlinedIcon },
    { label: 'Statistiques', value: compteurs.statistiques.total, icon: BarChartOutlinedIcon },
    { label: 'Comptes-rendus', value: compteurs.comptes_rendus.total, icon: EventNoteOutlinedIcon },
    { label: 'Documents', value: compteurs.documents.total, icon: FolderOutlinedIcon },
    { label: 'Activités', value: compteurs.activites.total, icon: DescriptionOutlinedIcon },
  ]

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <DirectionHero direction={direction} showBack={isDgView} isInstitutionalView={isDgView} />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)', lg: 'repeat(5, 1fr)' },
            gap: 2,
          }}
        >
          {kpis.map((kpi, i) => (
            <KpiMiniCard key={kpi.label} {...kpi} delay={i * 0.05} />
          ))}
        </Box>

        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            variant="scrollable"
            scrollButtons="auto"
          >
            {TAB_PANELS.map((t) => (
              <Tab key={t.id} label={t.label} />
            ))}
          </Tabs>
        </Box>

        {tab === 0 && (
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 4 }}>
              <ChartCard>
                <WorkflowDonutChart
                  title="Rapports par statut"
                  data={graphiques.workflow_rapports}
                  colorMap={WORKFLOW_COLORS}
                />
              </ChartCard>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <ChartCard>
                <WorkflowDonutChart
                  title="Comptes-rendus par statut"
                  data={graphiques.workflow_comptes_rendus}
                  colorMap={WORKFLOW_COLORS}
                />
              </ChartCard>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <ChartCard>
                <ActivitesPieChart data={graphiques.activites_par_statut} />
              </ChartCard>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <StatistiquesChartsPanel
                items={graphiques.statistiques_indicateurs}
                title="Indicateurs statistiques"
                showKpis={false}
                compact
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <ChartCard>
                <WorkflowDonutChart
                  title="Documents par statut"
                  data={graphiques.workflow_documents}
                  colorMap={WORKFLOW_COLORS}
                />
              </ChartCard>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <ChartCard>
                <DocumentsTypeChart data={graphiques.documents_par_type} />
              </ChartCard>
            </Grid>
          </Grid>
        )}

        {tab === 1 && (
          <>
            {isDgView && (
              <Alert severity="info" variant="outlined" sx={{ mb: 2 }}>
                Vue direction générale : seuls les rapports <strong>validés</strong> par le
                directeur sont affichés.
              </Alert>
            )}
            <EntityDataTable
              title="Rapports"
              rows={rapports}
              emptyMessage={
                isDgView
                  ? 'Aucun rapport validé pour cette direction'
                  : 'Aucun rapport pour cette direction'
              }
              onRowClick={setDetailRapport}
              columns={[
                { key: 'titre', label: 'Titre' },
                { key: 'periode', label: 'Période' },
                { key: 'type_rapport', label: 'Type' },
                { key: 'statut', label: 'Statut', render: (r) => <StatusChip statut={r.statut} /> },
                { key: 'resume', label: 'Résumé', render: (r) => <TruncatedText text={r.resume} /> },
              ]}
            />
          </>
        )}

        {tab === 2 && (
          <>
            {isDgView && (
              <Alert severity="info" variant="outlined" sx={{ mb: 2 }}>
                Seules les statistiques <strong>validées</strong> sont visibles en vue DG/DGA.
              </Alert>
            )}
            <StatistiquesChartsPanel items={statistiques} title="Indicateurs de la direction" />

            <EntityDataTable
              title="Statistiques"
              rows={statistiques}
              emptyMessage={isDgView ? 'Aucune statistique validée' : 'Aucune statistique pour cette direction'}
              onRowClick={setDetailStat}
              columns={[
              { key: 'indicateur', label: 'Indicateur' },
              { key: 'libelle', label: 'Libellé' },
              { key: 'periode', label: 'Période' },
              {
                key: 'valeur',
                label: 'Valeur',
                render: (r) => (
                  <Typography variant="body2" fontWeight={700}>
                    {r.valeur} {r.unite}
                  </Typography>
                ),
              },
              { key: 'statut', label: 'Statut', render: (r) => <StatusChip statut={r.statut} /> },
              { key: 'commentaire', label: 'Commentaire', render: (r) => <TruncatedText text={r.commentaire} max={60} /> },
            ]}
            />
          </>
        )}

        {tab === 3 && (
          <>
            {isDgView && (
              <Alert severity="info" variant="outlined" sx={{ mb: 2 }}>
                Seuls les comptes-rendus <strong>validés</strong> sont visibles en vue DG/DGA.
              </Alert>
            )}
            <EntityDataTable
              title="Comptes-rendus de réunion"
              rows={comptes_rendus}
              emptyMessage={isDgView ? 'Aucun compte-rendu validé' : 'Aucun compte-rendu pour cette direction'}
              onRowClick={setDetailCr}
              columns={[
              { key: 'titre', label: 'Titre' },
              { key: 'date_reunion', label: 'Date réunion' },
              { key: 'statut', label: 'Statut', render: (r) => <StatusChip statut={r.statut} /> },
              { key: 'participants', label: 'Participants', render: (r) => <TruncatedText text={r.participants} max={50} /> },
              { key: 'decisions', label: 'Décisions', render: (r) => <TruncatedText text={r.decisions} /> },
            ]}
            />
          </>
        )}

        {tab === 4 && (
          <>
            {isDgView && (
              <Alert severity="info" variant="outlined" sx={{ mb: 2 }}>
                Seuls les documents <strong>validés</strong> sont visibles en vue DG/DGA.
              </Alert>
            )}
            <EntityDataTable
              title="Documents"
              rows={documents}
              emptyMessage={isDgView ? 'Aucun document validé' : 'Aucun document pour cette direction'}
              onRowClick={setDetailDocument}
              columns={[
                { key: 'titre', label: 'Titre' },
                { key: 'type_document', label: 'Type' },
                { key: 'statut', label: 'Statut', render: (r) => <StatusChip statut={r.statut} /> },
                {
                  key: 'fichier',
                  label: 'Fichier',
                  render: (r) =>
                    r.fichier ? (
                      <Typography
                        component="a"
                        href={getMediaUrl(r.fichier)}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="body2"
                        color="primary"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Ouvrir
                      </Typography>
                    ) : '—',
                },
                { key: 'description', label: 'Description', render: (r) => <TruncatedText text={r.description} /> },
              ]}
            />
          </>
        )}

        {tab === 5 && (
          <EntityDataTable
            title="Activités"
            rows={activites}
            emptyMessage="Aucune activité pour cette direction"
            onRowClick={setDetailActivite}
            columns={[
              { key: 'titre', label: 'Titre' },
              { key: 'priorite', label: 'Priorité', render: (r) => <PrioriteChip priorite={r.priorite} /> },
              { key: 'statut', label: 'Statut', render: (r) => <StatusChip statut={r.statut} /> },
              { key: 'responsable', label: 'Responsable' },
              { key: 'date_debut', label: 'Début' },
              { key: 'date_fin_prevue', label: 'Fin prévue' },
              { key: 'description', label: 'Description', render: (r) => <TruncatedText text={r.description} /> },
            ]}
          />
        )}
        {tab === 6 && (
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <HistoryOutlinedIcon color="primary" fontSize="small" />
                <Typography variant="subtitle1" fontWeight={700}>
                  Journal de la direction {direction.code}
                </Typography>
              </Stack>
            </Box>
            <HistoriqueTable rows={historique ?? []} loading={historiqueLoading} />
          </Card>
        )}
      </Stack>

      <RapportDetailDialog open={Boolean(detailRapport)} rapport={detailRapport} onClose={() => setDetailRapport(null)} />
      <StatistiqueDetailDialog open={Boolean(detailStat)} item={detailStat} onClose={() => setDetailStat(null)} />
      <CompteRenduDetailDialog open={Boolean(detailCr)} item={detailCr} onClose={() => setDetailCr(null)} />
      <DocumentDetailDialog open={Boolean(detailDocument)} item={detailDocument} onClose={() => setDetailDocument(null)} />
      <ActiviteDetailDialog open={Boolean(detailActivite)} item={detailActivite} onClose={() => setDetailActivite(null)} />
    </AnimatedPage>
  )
}

export default DirectionDetailPage
